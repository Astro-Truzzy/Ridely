from PIL import Image
import os

SRC = r"e:\DESKTOP\Ridely\public\Web Images"
TMP = os.path.join(SRC, "mockups", "_converted")

def probe(path, name):
    im = Image.open(path).convert("L")
    w, h = im.size
    px = im.load()
    print(f"--- {name} {im.size}")
    # mean luminance of row + ink fraction with threshold 200, rows 0..70
    for y in range(0, 72, 4):
        row = [px[x, y] for x in range(0, w, 4)]
        mean = sum(row) / len(row)
        ink = sum(1 for v in row if v < 200) / len(row)
        inkL = sum(1 for x in range(0, w // 5) if px[x, y] < 200) / (w // 5 // 4 + 1)
        inkR = sum(1 for x in range(4 * w // 5, w, 4) if px[x, y] < 200) / (w // 5 // 4 + 1)
        print(f"  y={y} mean={mean:.0f} ink={ink:.3f} inkL={inkL:.3f} inkR={inkR:.3f}")

for f in ["1. Home screen.jpg", "4. Dropoff.jpg", "5. Confirm booking.jpg", "6. Live Tracking.jpg", "7. Chat.jpg"]:
    probe(os.path.join(SRC, f), f)

# HEIC-converted: check for notch/island at top center
for slug in ["parcel-size", "pick-up"]:
    im = Image.open(os.path.join(TMP, slug + ".jpg")).convert("L")
    w, h = im.size
    px = im.load()
    print(f"--- {slug} center-top probe ({w}x{h})")
    for y in range(0, 120, 6):
        vals = [px[x, y] for x in range(w // 2 - 150, w // 2 + 150, 10)]
        mean = sum(vals) / len(vals)
        mn = min(vals)
        print(f"  y={y} center mean={mean:.0f} min={mn}")