#!/usr/bin/env python3
import asyncio
import cv2
from ultralytics import YOLO
"""
class for handeling video capture 
"""
class New_Video:
    def __init__(self, ip : str,
                 port : str, 
                 model : str, 
                 password : str,
                 user_name : str):
        self.ip = ip
        self.port = port
        self.model = YOLO(model)
        self.user_name = user_name
        self.password = password
    def start_camera(self):
        try:
            video_feed = cv2.VideoCapture(f"rtsp://{self.user_name}:{self.password}@{self.ip}:{self.port}/live")
            return(video_feed)
        except:
            print("something went wrong when starting camera")
            return(1)

    def show_video_only(self):
        video_feed = self.start_camera()
        while True:
            ret, frame = video_feed.read()
            if not ret:
                break
            cv2.imshow("Live strem", frame)
            if cv2.waitKey(20) == 27:
                break
        self.stop_camera(video_feed)

    def stop_camera(self, video_feed):
        video_feed.release()
        video_feed.destroyAllWindows()
    def __str__(self):
        return (f"a class focused getting and removing video feed")

if(__name__ == "__main__"):
    new_video_object = New_Video(ip="10.31.174.228", 
                                 model="./best_traffic_small_yolo.pt",
                                 port="1935",
                                 password="admin",
                                 user_name="admin") 

    new_video_object.show_video_only()

#
