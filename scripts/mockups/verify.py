import os
from PIL import Image

OUT = r"e:\DESKTOP\Ridely\public\Web Images\mockups"
slugs = ["home-screen", "parcel-size", "pick-up", "dropoff", "confirm-booking", "live-tracking", "chat"]
# geometry: MARGIN=70, BEZEL=18, GLASS=5 -> screen origin (93,93), screen 585x1244
for s in slugs:
    im = Image.open(os.path.join(OUT, s + ".png")).convert("RGBA")
    px = im.load()
    island = px[93 + 585 // 2, 93 + 18 + 26]          # center of dynamic island
    time_ink = any(px[93 + x, 93 + 30][0] < 100 for x in range(58, 130))
    indicator = px[93 + 585 // 2, 93 + 1244 - 18]
    # content variety: stddev of screen region
    region = im.crop((93, 93, 93 + 585, 93 + 1244)).convert("L")
    hist = region.histogram()
    mean = sum(i * c for i, c in enumerate(hist)) / sum(hist)
    var = (sum((i - mean) ** 2 * c for i, c in enumerate(hist)) / sum(hist)) ** 0.5
    # corners of canvas transparent?
    corner = px[2, 2][3]
    print(f"{s}: island={island[:3]} time_ink={time_ink} indicator={indicator[:3]} "
          f"content_mean={mean:.0f} sd={var:.0f} corner_alpha={corner}")