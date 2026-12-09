import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pillow_heif
pillow_heif.register_heif_opener()

SRC = r"e:\DESKTOP\Ridely\public\Web Images"
OUT = os.path.join(SRC, "mockups")
os.makedirs(OUT, exist_ok=True)

# ---- geometry (screen 585 x 1244, iPhone-style frame) ----
SW, SH = 585, 1244          # screen size
BEZEL = 18                  # metal edge thickness
GLASS = 5                   # black glass border inside bezel
R_SCREEN = 66               # screen corner radius
RAD = R_SCREEN + BEZEL + GLASS
MARGIN = 70                 # canvas margin for shadow

FRAME_W = SW + 2 * (BEZEL + GLASS)
FRAME_H = SH + 2 * (BEZEL + GLASS)
CANVAS_W = FRAME_W + 2 * MARGIN
CANVAS_H = FRAME_H + 2 * MARGIN + 20

METAL = (213, 117, 58, 255) # brand orange #d5753a        # titanium light
METAL_DARK = (150, 80, 40, 255)
GLASS_C = (11, 11, 13, 255)
BTN = (170, 92, 46, 255)

def font(size, bold=True):
    cands = [
        r"C:\Windows\Fonts\segoesemibold.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
    ]
    for c in cands:
        if os.path.exists(c):
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()

def rounded_mask(size, radius):
    m = Image.new("L", size, 0)
    d = ImageDraw.Draw(m)
    d.rounded_rectangle([0, 0, size[0] - 1, size[1] - 1], radius, fill=255)
    return m

def draw_status_bar(d, w):
    """iOS-style status bar: time left, signal/wifi/battery right. Black ink."""
    ink = (17, 17, 17, 255)
    f = font(27)
    # time
    d.text((58, 22), "9:41", font=f, fill=ink)
    # signal bars (4 ascending)
    bx, by = w - 168, 44
    for i in range(4):
        hgt = 8 + i * 5
        d.rounded_rectangle([bx + i * 10, by - hgt, bx + i * 10 + 6, by], 2, fill=ink)
    # wifi: three arcs + dot
    cx, cy = w - 116, by - 2
    for i, r in enumerate([16, 11, 6]):
        d.arc([cx - r, cy - r, cx + r, cy + r], 200, 340, fill=ink, width=4)
    d.ellipse([cx - 2, cy - 4, cx + 2, cy], fill=ink)
    # battery
    bxx, byy, bw, bh = w - 92, by - 17, 34, 17
    d.rounded_rectangle([bxx, byy, bxx + bw, byy + bh], 5, outline=ink, width=2)
    d.rounded_rectangle([bxx + 3, byy + 3, bxx + bw - 9, byy + bh - 3], 3, fill=ink)
    d.rounded_rectangle([bxx + bw + 2, byy + 5, bxx + bw + 5, byy + bh - 5], 1, fill=ink)

def build_mockup(content_img, out_slug):
    # --- content: fill screen ---
    screen = content_img.resize((SW, SH), Image.LANCZOS).convert("RGB")

    # --- frame layers ---
    canvas = Image.new("RGBA", (CANVAS_W, CANVAS_H), (0, 0, 0, 0))

    # shadow
    sh = Image.new("RGBA", (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sh)
    fx, fy = MARGIN, MARGIN
    sd.rounded_rectangle([fx + 6, fy + 22, fx + FRAME_W + 6, fy + FRAME_H + 22],
                         RAD + 6, fill=(0, 0, 0, 90))
    sh = sh.filter(ImageFilter.GaussianBlur(22))
    canvas = Image.alpha_composite(canvas, sh)

    d = ImageDraw.Draw(canvas)

    # side buttons (behind frame visually: draw before frame)
    # left: action + volume up/down; right: power
    bw_out = 7
    d.rounded_rectangle([fx - bw_out, fy + 250, fx + 4, fy + 310], 4, fill=BTN)          # action
    d.rounded_rectangle([fx - bw_out, fy + 360, fx + 4, fy + 460], 4, fill=BTN)          # vol up
    d.rounded_rectangle([fx - bw_out, fy + 490, fx + 4, fy + 590], 4, fill=BTN)          # vol dn
    d.rounded_rectangle([fx + FRAME_W - 4, fy + 380, fx + FRAME_W + bw_out, fy + 540], 4, fill=BTN)  # power

    # titanium band
    d.rounded_rectangle([fx, fy, fx + FRAME_W, fy + FRAME_H], RAD, fill=METAL)
    # thin dark outline for edge definition
    d.rounded_rectangle([fx, fy, fx + FRAME_W, fy + FRAME_H], RAD, outline=METAL_DARK, width=2)
    # black glass border
    d.rounded_rectangle([fx + BEZEL, fy + BEZEL, fx + FRAME_W - BEZEL, fy + FRAME_H - BEZEL],
                        RAD - BEZEL, fill=GLASS_C)

    # subtle vertical sheen on metal: lighten top half of band slightly
    sheen = Image.new("RGBA", (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    snd = ImageDraw.Draw(sheen)
    snd.rounded_rectangle([fx, fy, fx + FRAME_W, fy + FRAME_H], RAD, fill=(255, 255, 255, 38))
    band_mask = Image.new("L", (CANVAS_W, CANVAS_H), 0)
    bmd = ImageDraw.Draw(band_mask)
    bmd.rounded_rectangle([fx, fy, fx + FRAME_W, fy + FRAME_H // 2], RAD, fill=255)
    sheen.putalpha(Image.composite(sheen.getchannel("A"), Image.new("L", sheen.size, 0), band_mask))
    canvas = Image.alpha_composite(canvas, sheen)
    d = ImageDraw.Draw(canvas)

    # screen
    sx, sy = fx + BEZEL + GLASS, fy + BEZEL + GLASS
    sm = rounded_mask((SW, SH), R_SCREEN)
    canvas.paste(screen, (sx, sy), sm)

    # screen overlays: island, status bar, home indicator
    ov = Image.new("RGBA", (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    od = ImageDraw.Draw(ov)
    # status bar drawn in screen coords via offset wrapper
    class Off:
        def __init__(self, dd, ox, oy):
            self.dd, self.ox, self.oy = dd, ox, oy
        def rounded_rectangle(self, box, r, **kw):
            x0, y0, x1, y1 = box
            self.dd.rounded_rectangle([x0 + self.ox, y0 + self.oy, x1 + self.ox, y1 + self.oy], r, **kw)
        def arc(self, box, a0, a1, **kw):
            x0, y0, x1, y1 = box
            self.dd.arc([x0 + self.ox, y0 + self.oy, x1 + self.ox, y1 + self.oy], a0, a1, **kw)
        def ellipse(self, box, **kw):
            x0, y0, x1, y1 = box
            self.dd.ellipse([x0 + self.ox, y0 + self.oy, x1 + self.ox, y1 + self.oy], **kw)
        def text(self, pos, s, **kw):
            self.dd.text((pos[0] + self.ox, pos[1] + self.oy), s, **kw)
    off = Off(od, sx, sy)
    draw_status_bar(off, SW)

    # Dynamic Island: black pill centered
    iw, ih = 190, 52
    ix = sx + (SW - iw) // 2
    od.rounded_rectangle([ix, sy + 18, ix + iw, sy + 18 + ih], ih // 2, fill=(0, 0, 0, 255))
    # camera dot inside island
    od.ellipse([ix + iw - 30, sy + 18 + ih // 2 - 8, ix + iw - 14, sy + 18 + ih // 2 + 8],
               fill=(28, 32, 44, 255))

    # home indicator
    hw = 200
    od.rounded_rectangle([sx + (SW - hw) // 2, sy + SH - 22, sx + (SW + hw) // 2, sy + SH - 14],
                         4, fill=(17, 17, 17, 230))

    # clip overlays to screen rounded mask
    ov_mask = Image.new("L", (CANVAS_W, CANVAS_H), 0)
    omd = ImageDraw.Draw(ov_mask)
    omd.rounded_rectangle([sx, sy, sx + SW, sy + SH], R_SCREEN, fill=255)
    ov.putalpha(Image.composite(ov.getchannel("A"), Image.new("L", ov.size, 0), ov_mask))
    canvas = Image.alpha_composite(canvas, ov)

    png_path = os.path.join(OUT, out_slug + ".png")
    canvas.save(png_path)
    webp_path = os.path.join(OUT, out_slug + ".webp")
    q = 88
    while True:
        canvas.save(webp_path, "WEBP", quality=q, method=6)
        if os.path.getsize(webp_path) <= 300 * 1024 or q <= 60:
            break
        q -= 6
    print(f"{out_slug}: canvas {canvas.size}, png {os.path.getsize(png_path)//1024}KB, "
          f"webp {os.path.getsize(webp_path)//1024}KB (q={q})")

# ---- load, crop, normalize to 585x1244 screen content ----
def load_cropped(path, top, bottom, shift=0):
    # shift: screen px the content is pushed down so the app's own header
    # (greeting/title row) clears the status bar + Dynamic Island, which
    # occupy screen y 18..70. Overflow is trimmed from the bottom.
    im = Image.open(path)
    im = im.convert("RGB")
    w, h = im.size
    im = im.crop((0, top, w, h - bottom))
    # scale to width 585
    tw = 585
    th = round(im.size[1] * tw / im.size[0])
    im = im.resize((tw, th), Image.LANCZOS)
    target = SH - shift
    if th > target:
        # compress vertically instead of trimming: keeps every UI element
        # (buttons, input bars) visible; <=4% squash is imperceptible
        im = im.resize((tw, target), Image.LANCZOS)
    canvas = Image.new("RGB", (tw, SH), (255, 255, 255))
    canvas.paste(im, (0, shift))
    return canvas

import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
TMP = os.path.join(SRC, "mockups", "_converted")

JOBS = [
    (os.path.join(SRC, "1. Home screen.jpg"),      48, 24, 35, "home-screen"),
    (os.path.join(TMP, "parcel-size.jpg"),         140, 0, 45, "parcel-size"),
    (os.path.join(TMP, "pick-up.jpg"),             140, 0, 45, "pick-up"),
    (os.path.join(SRC, "4. Dropoff.jpg"),          48, 24, 35, "dropoff"),
    (os.path.join(SRC, "5. Confirm booking.jpg"),  48, 24, 35, "confirm-booking"),
    (os.path.join(SRC, "6. Live Tracking.jpg"),    48, 24, 40, "live-tracking"),
    (os.path.join(SRC, "7. Chat.jpg"),             48, 24, 42, "chat"),
]

for path, top, bottom, shift, slug in JOBS:
    if len(sys.argv) > 1 and slug not in sys.argv[1:]:
        continue
    content = load_cropped(path, top, bottom, shift)
    build_mockup(content, slug)

print("done")