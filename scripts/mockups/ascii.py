import os
from PIL import Image

OUT = r"e:\DESKTOP\Ridely\public\Web Images\mockups"
im = Image.open(os.path.join(OUT, "chat.png")).convert("L")
# ascii dump of screen top strip: canvas x 70..500, y 90..180, downsample 4x
crop = im.crop((70, 90, 510, 180)).resize((110, 23))
chars = " .:-=+*#%@"
for y in range(crop.size[1]):
    line = ""
    for x in range(crop.size[0]):
        v = crop.getpixel((x, y))
        line += chars[min(9, (255 - v) * 10 // 256)]
    print(f"{90 + y * 4:4d} |{line}|")