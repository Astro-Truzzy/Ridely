"""Probe bottom 200 rows of each source screenshot: find where the last
significant UI band ends (dark/colored ink rows)."""
import os
from PIL import Image
import pillow_heif
pillow_heif.register_heif_opener()

SRC = r"e:\DESKTOP\Ridely\public\Web Images"

files = ["1. Home screen.jpg", "2. Parcel Size.HEIC", "3. Pick Up.HEIC",
         "4. Dropoff.jpg", "5. Confirm booking.jpg", "6. Live Tracking.jpg",
         "7. Chat.jpg"]

for f in files:
    im = Image.open(os.path.join(SRC, f)).convert("RGB")
    g = im.convert("L")
    w, h = g.size
    px = g.load()
    print(f"--- {f} {w}x{h}")
    for y in range(h - 260, h, 8):
        dark = sum(1 for x in range(0, w, 4) if px[x, y] < 200)
        tot = len(range(0, w, 4))
        frac = dark / tot
        if frac > 0.002:
            xs = [x for x in range(0, w, 4) if px[x, y] < 200]
            print(f" y={y}: ink={frac:.3f} xrange=({xs[0]},{xs[-1]})")