import os
from PIL import Image

OUT = r"e:\DESKTOP\Ridely\public\Web Images\mockups"
im = Image.open(os.path.join(OUT, "chat.png")).convert("RGBA")
px = im.load()
for y in [100, 114, 122, 130, 140, 150, 160]:
    dark = [x for x in range(70, 700) if px[x, y][0] < 60 and px[x, y][3] > 200]
    if dark:
        # find contiguous runs
        runs = []
        start = prev = dark[0]
        for x in dark[1:]:
            if x > prev + 3:
                runs.append((start, prev))
                start = x
            prev = x
        runs.append((start, prev))
        print(y, runs)
    else:
        print(y, "none")