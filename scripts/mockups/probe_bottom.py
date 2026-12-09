from PIL import Image
import os
SRC = r"e:\DESKTOP\Ridely\public\Web Images"
TMP = os.path.join(SRC, "mockups", "_converted")

def probe(path, name):
    im = Image.open(path).convert("L")
    w, h = im.size
    px = im.load()
    print(f"--- {name} {w}x{h}")
    for y in range(h - 64, h, 4):
        mid = [px[x, y] for x in range(w // 3, 2 * w // 3, 6)]
        edge = [px[x, y] for x in range(0, w // 8, 6)]
        mmean = sum(mid) / len(mid)
        emean = sum(edge) / len(edge)
        print(f"  y={y} midMean={mmean:.0f} midMin={min(mid)} edgeMean={emean:.0f}")

for f in ["1. Home screen.jpg", "4. Dropoff.jpg", "5. Confirm booking.jpg",
          "6. Live Tracking.jpg", "7. Chat.jpg"]:
    probe(os.path.join(SRC, f), f)
for s in ["parcel-size", "pick-up"]:
    probe(os.path.join(TMP, s + ".jpg"), s)