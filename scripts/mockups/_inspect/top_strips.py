from PIL import Image
import os
SRC = r"e:\DESKTOP\Ridely\public\Web Images"
os.makedirs(os.path.join(os.path.dirname(__file__), "strips"), exist_ok=True)
for f in ["1. Home screen.jpg", "4. Dropoff.jpg", "5. Confirm booking.jpg",
          "6. Live Tracking.jpg", "7. Chat.jpg"]:
    im = Image.open(os.path.join(SRC, f)).convert("RGB")
    w, h = im.size
    print(f, im.size)
    im.crop((0, 0, w, 300)).save(
        os.path.join(os.path.dirname(__file__), "strips", "top_" + f.split(".")[0].strip() + ".png"))
print("ok")