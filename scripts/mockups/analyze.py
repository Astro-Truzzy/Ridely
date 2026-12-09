import sys, os
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pillow_heif
pillow_heif.register_heif_opener()

SRC = r"e:\DESKTOP\Ridely\public\Web Images"
TMP = os.path.join(SRC, "mockups", "_converted")
os.makedirs(TMP, exist_ok=True)

files = [
    ("1. Home screen.jpg", "home-screen"),
    ("2. Parcel Size.HEIC", "parcel-size"),
    ("3. Pick Up.HEIC", "pick-up"),
    ("4. Dropoff.jpg", "dropoff"),
    ("5. Confirm booking.jpg", "confirm-booking"),
    ("6. Live Tracking.jpg", "live-tracking"),
    ("7. Chat.jpg", "chat"),
]

for fname, slug in files:
    path = os.path.join(SRC, fname)
    im = Image.open(path)
    if fname.endswith(".HEIC"):
        out = os.path.join(TMP, slug + ".jpg")
        im.convert("RGB").save(out, quality=95)
        im = Image.open(out)
    print(f"{fname}: {im.size} mode={im.mode}")
    g = im.convert("L")
    w, h = im.size
    px = g.load()
    # profile top 160 rows: fraction of "dark" pixels (<128) per row
    for y in range(0, min(160, h), 4):
        dark = sum(1 for x in range(0, w, 2) if px[x, y] < 128)
        tot = len(range(0, w, 2))
        frac = dark / tot
        if frac > 0.005:
            # locate horizontal extent of dark pixels in this row
            xs = [x for x in range(0, w, 2) if px[x, y] < 128]
            print(f"  y={y}: dark={frac:.3f} xrange=({xs[0]},{xs[-1]})")