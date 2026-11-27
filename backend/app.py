from flask import Flask, request, jsonify
from flask_cors import CORS
from ultralytics import YOLO
from sahi import AutoDetectionModel
from sahi.predict import get_sliced_prediction
from PIL import Image
import numpy as np
import io
import base64
import cv2
import time
import traceback

app = Flask(__name__)
CORS(app)

# Stage 1: Domain Gatekeeper (Microscopy vs. Non-Microscopy)
gatekeeper_model = YOLO("gatekeeper.pt")

# Stage 2: Multi-scale Microplastic & Fiber Detector
MODEL_PATH = "best.pt"
native_model = YOLO(MODEL_PATH)
sahi_model = AutoDetectionModel.from_pretrained(
    model_type="yolov8",
    model_path=MODEL_PATH,
    confidence_threshold=0.20,
    device="cpu"
)

def is_microscopy_image(rgb_arr, min_prob=0.55):
    """Pass dark-field/stereo dishes via gatekeeper.pt and allow uniform low-saturation brightfield slides."""
    res = gatekeeper_model.predict(rgb_arr, imgsz=128, verbose=False)[0]
    probs = res.probs
    top_class = res.names[int(probs.top1)]
    top_conf = float(probs.top1conf)
    print(f"[Gatekeeper] class={top_class}, conf={top_conf:.3f}")

    if top_class == "microscopy" and top_conf >= min_prob:
        return True

    # Fallback for brightfield slides with particles (uniform lighting + low-saturation bright background)
    hsv = cv2.cvtColor(rgb_arr, cv2.COLOR_RGB2HSV)
    h, _ = rgb_arr.shape[:2]
    top_val = float(np.mean(hsv[:h // 4, :, 2]))
    bot_val = float(np.mean(hsv[3 * h // 4:, :, 2]))
    uniform_lighting = abs(top_val - bot_val) < 45
    brightfield_bg_ratio = float(np.mean((hsv[:, :, 1] < 60) & (hsv[:, :, 2] > 135)))

    return bool(uniform_lighting and brightfield_bg_ratio >= 0.45)

def strip_hud_bar(rgb_arr):
    """Strip solid black telemetry bar (e.g., NavCam | 20x) only when there is a sharp horizontal banner edge."""
    h, _ = rgb_arr.shape[:2]
    gray = cv2.cvtColor(rgb_arr, cv2.COLOR_RGB2GRAY)
    bottom_strip = gray[int(0.91 * h):, :]
    above_strip = gray[int(0.84 * h):int(0.89 * h), :]

    if np.mean(bottom_strip) < 25 and np.std(bottom_strip) < 18 and np.mean(above_strip) > 40:
        return rgb_arr[:int(h * 0.88), :]
    return rgb_arr

def remove_enclosing_boxes(detections):
    """Remove giant false boxes (e.g., circular eyepiece boundary) that enclose smaller particle boxes."""
    if len(detections) <= 1:
        return detections
    keep = []
    for i, (cls_i, score_i, (x1, y1, x2, y2)) in enumerate(detections):
        area_i = max(1, (x2 - x1) * (y2 - y1))
        encloses_other = any(
            i != j
            and area_i > 3.5 * max(1, (bx2 - bx1) * (by2 - by1))
            and bx1 >= x1 - 8 and by1 >= y1 - 8 and bx2 <= x2 + 8 and by2 <= y2 + 8
            for j, (_, _, (bx1, by1, bx2, by2)) in enumerate(detections)
        )
        if not encloses_other:
            keep.append((cls_i, score_i, [x1, y1, x2, y2]))
    return keep

def merge_touching_boxes(detections, iou_thresh=0.15):
    """Merge overlapping boxes of the same class so multi-toned macro fragments stay whole."""
    if len(detections) <= 1:
        return detections
    merged, used = [], [False] * len(detections)

    for i in range(len(detections)):
        if used[i]:
            continue
        cls_i, score_i, (x1, y1, x2, y2) = detections[i]
        for j in range(i + 1, len(detections)):
            if used[j] or detections[j][0] != cls_i:
                continue
            _, score_j, (bx1, by1, bx2, by2) = detections[j]
            ix1, iy1 = max(x1, bx1), max(y1, by1)
            ix2, iy2 = min(x2, bx2), min(y2, by2)
            inter = max(0, ix2 - ix1) * max(0, iy2 - iy1)
            area_a = max(1, (x2 - x1) * (y2 - y1))
            area_b = max(1, (bx2 - bx1) * (by2 - by1))
            if (inter / min(area_a, area_b)) >= iou_thresh:
                x1, y1 = min(x1, bx1), min(y1, by1)
                x2, y2 = max(x2, bx2), max(y2, by2)
                score_i = max(score_i, score_j)
                used[j] = True
        used[i] = True
        merged.append((cls_i, score_i, [x1, y1, x2, y2]))
    return merged

@app.route("/predict", methods=["POST"])
def predict():
    try:
        if "file" not in request.files:
            return jsonify({"error": "No file uploaded"}), 400

        file = request.files["file"]
        raw_rgb = np.array(Image.open(io.BytesIO(file.read())).convert("RGB"))
        clean_rgb = strip_hud_bar(raw_rgb)
        h, w = clean_rgb.shape[:2]

        conf_threshold = float(request.form.get("conf", 0.20))
        start_time = time.perf_counter()

        raw_preds = []
        valid_domain = bool(is_microscopy_image(clean_rgb))

        if valid_domain:
            # 1. Native full-image pass (captures large 20x macro fragments intact)
            results = native_model.predict(clean_rgb, conf=conf_threshold, imgsz=640, verbose=False)
            for box in results[0].boxes:
                cls_name = native_model.names[int(box.cls[0])]
                score = float(box.conf[0])
                raw_preds.append((cls_name, score, box.xyxy[0].tolist()))

            # 2. SAHI sliced pass when no giant macro object dominates (catches tiny specks in wide eyepiece views)
            has_large_macro = any(
                0.12 * (w * h) < ((c[2] - c[0]) * (c[3] - c[1])) < 0.55 * (w * h)
                for _, _, c in raw_preds
            )
            if not has_large_macro:
                sliced = get_sliced_prediction(
                    Image.fromarray(clean_rgb),
                    sahi_model,
                    slice_height=480,
                    slice_width=480,
                    overlap_height_ratio=0.25,
                    overlap_width_ratio=0.25,
                    perform_standard_pred=False,
                    verbose=0
                )
                for p in sliced.object_prediction_list:
                    raw_preds.append((p.category.name, float(p.score.value), p.bbox.to_xyxy()))

        speed_ms = (time.perf_counter() - start_time) * 1000

        filtered_preds = []
        for raw_class, score, coords in raw_preds:
            if score < conf_threshold:
                continue
            x1, y1, x2, y2 = coords
            bw, bh = x2 - x1, y2 - y1
            # Reject full-eyepiece circles or outer dish rims (>55% of frame or spanning >88% width)
            if (bw * bh) > 0.55 * (w * h) or bw > 0.88 * w:
                continue
            norm_class = "Fiber" if raw_class.lower() == "fiber" else "Microplastic"
            filtered_preds.append((norm_class, score, [x1, y1, x2, y2]))

        final_preds = merge_touching_boxes(remove_enclosing_boxes(filtered_preds))

        annotated_img = cv2.cvtColor(clean_rgb, cv2.COLOR_RGB2BGR)
        box_thickness = max(2, int(min(w, h) / 350))
        font_scale = max(0.42, min(w, h) / 1500)
        label_thickness = 1

        detections = []
        fibers_count = 0
        microplastics_count = 0

        for display_class, score, coords in final_preds:
            x1, y1, x2, y2 = [int(round(c)) for c in coords]
            if display_class == "Fiber":
                fibers_count += 1
                color = (0, 215, 255)
            else:
                microplastics_count += 1
                color = (235, 195, 20)

            cv2.rectangle(annotated_img, (x1, y1), (x2, y2), color, box_thickness)

            label = f"{display_class} {score:.2f}"
            (tw, th), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, font_scale, label_thickness)
            label_x1 = min(x1, max(0, w - tw - 6))
            label_y1 = max(0, y1 - th - 6)
            cv2.rectangle(annotated_img, (label_x1, label_y1), (label_x1 + tw + 4, y1), color, -1)
            cv2.putText(
                annotated_img,
                label,
                (label_x1 + 2, max(th + 2, y1 - 3)),
                cv2.FONT_HERSHEY_SIMPLEX,
                font_scale,
                (15, 15, 15),
                label_thickness,
                cv2.LINE_AA
            )

            detections.append({
                "class": display_class,
                "confidence": float(score),
                "coordinates": [float(x1), float(y1), float(x2), float(y2)]
            })

        _, buffer = cv2.imencode(".jpg", annotated_img)
        img_base64 = base64.b64encode(buffer).decode("utf-8")

        return jsonify({
            "is_valid_sample": bool(valid_domain),
            "particle_count": len(detections),
            "fibers_count": fibers_count,
            "fragments_count": microplastics_count,
            "detections": detections,
            "inference_time": round(speed_ms, 1),
            "annotated_image": f"data:image/jpeg;base64,{img_base64}"
        })
    except Exception as e:
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(port=5000)