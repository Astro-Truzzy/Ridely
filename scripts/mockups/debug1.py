import os, sys
from PIL import Image, ImageDraw

SRC = r"e:\DESKTOP\Ridely\public\Web Images"
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

def load_cropped(path, top, bottom, pad_top=0):
    SH = 1244
    im = Image.open(path).convert("RGB")
    w, h = im.size
    im = im.crop((0, top, w, h - bottom))
    tw = 585
    th = round(im.size[1] * tw / im.size[0])
    im = im.resize((tw, th), Image.LANCZOS)
    if th < SH:
        canvas = Image.new("RGB", (tw, SH), (255, 255, 255))
        canvas.paste(im, (0, pad_top))
        im = canvas
    return im

content = load_cropped(os.path.join(SRC, "7. Chat.jpg"), 48, 24, 0)
content.save(r"e:\DESKTOP\Ridely\scripts\mockups\dbg_screen.png")

def ascii_dump(im, x0, y0, x1, y1, wchars=110):
    g = im.convert("L")
    crop = g.crop((x0, y0, x1, y1))
    scale = (x1 - x0) // wchars or 1
    crop = crop.resize((wchars, max(1, (y1 - y0) // scale)))
    chars = " .:-=+*#%@"
    print(f"region ({x0},{y0})-({x1},{y1})")
    for y in range(crop.size[1]):
        line = "".join(chars[min(9, (255 - crop.getpixel((x, y))) * 10 // 256)]
                       for x in range(crop.size[0]))
        print(f"{y0 + y * scale:4d} |{line}|")

ascii_dump(content, 0, 0, 585, 200, 100)