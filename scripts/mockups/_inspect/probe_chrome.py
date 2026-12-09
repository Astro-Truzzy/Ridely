import os
from PIL import Image
import pillow_heif
pillow_heif.register_heif_opener()

SRC = r"e:\DESKTOP\Ridely\public\Web Images"
TMP = os.path.join(SRC, "mockups", "_converted")

for slug, path in [("parcel-size", os.path.join(TMP, "parcel-size.jpg")),
                   ("pick-up", os.path.join(TMP, "pick-up.jpg"))]:
    im = Image.open(path).convert("L")
    w, h = im.size
    px = im.load()
    print(f"--- {slug} {w}x{h}")
    for y in range(60, 400, 6):
        dark = sum(1 for x in range(0, w, 3) if px[x, y] < 150)
        tot = len(range(0, w, 3))
        frac = dark / tot
        if frac > 0.002:
            xs = [x for x in range(0, w, 3) if px[x, y] < 150]
            print(f" y={y}: dark={frac:.3f} xrange=({xs[0]},{xs[-1]})")