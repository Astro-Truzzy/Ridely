import os
from PIL import Image

OUT = r"e:\DESKTOP\Ridely\public\Web Images\mockups"
im = Image.open(os.path.join(OUT, "chat.png")).convert("RGBA")
px = im.load()
# scan top-left screen area for dark ink (time text)
found = []
for y in range(93, 93 + 90):
    xs = [x for x in range(93, 93 + 300) if px[x, y][0] < 100 and px[x, y][3] > 128]
    if xs:
        found.append((y, xs[0], xs[-1], len(xs)))
for row in found[:30]:
    print(row)