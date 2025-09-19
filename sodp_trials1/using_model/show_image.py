#!/usr/bin/env python3
import cv2
from ultralytics import YOLO

model = YOLO("./best_traffic_small_yolo.pt")
image = cv2.imread("./Untitled-design-16.png")

# Run detection
results = model(image)

# Get annotated image (with bounding boxes, labels, etc.)
annotated_frame = results[0].plot()

# Show in OpenCV window
cv2.imshow("Detections", annotated_frame)
cv2.waitKey(0)      # waits for a key press
cv2.destroyAllWindows()

