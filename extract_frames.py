import cv2
import os

video_path = r'c:\WLC_WEBSITE\www.wlc.org.in\assets\wlc website rcording.mp4'
output_dir = r'c:\WLC_WEBSITE\rebuild\video_frames'

if not os.path.exists(output_dir):
    os.makedirs(output_dir)

cap = cv2.VideoCapture(video_path)

if not cap.isOpened():
    print(f"Error: Could not open video file at {video_path}")
    exit()

fps = cap.get(cv2.CAP_PROP_FPS)
print(f"Video FPS: {fps}")

frame_count = 0
saved_count = 0
interval_sec = 2 # Extract one frame every 2 seconds
interval_frames = int(fps * interval_sec)

while True:
    ret, frame = cap.read()
    if not ret:
        break

    if frame_count % interval_frames == 0:
        output_path = os.path.join(output_dir, f'frame_{saved_count:03d}.jpg')
        cv2.imwrite(output_path, frame)
        print(f"Saved {output_path}")
        saved_count += 1

    frame_count += 1

cap.release()
print("Done extracting frames.")
