#!/usr/bin/env python3
import cv2 as cv
from ultralytics import YOLO
model = YOLO("./best_traffic_small_yolo.pt")
try:
    video_feed = cv.VideoCapture(f"rtsp://admin:admin@10.31.174.228:1935/live") 
except:
    print("something went wrong when starting camera")
model = YOLO("./best_traffic_small_yolo.pt")
while True:
    ret, frame= video_feed.read()
    if not ret:
        break
    results = model(frame)
    for result in results:
        boxes = result. boxes # Boxes
        masks = result. masks # Masks
        keypoints = result. keypoints
        probs = result. probs # Probs
        obb = result.obb # Oriented boxes object for OBB outputs
        cv.imshow("Live Stream", result.plot())
        break

cap.release()
cv.destroyAllWindows()

