"""Render the Vault workflow video: one one-time workflow, start to finish.

Every screen is a Figma frame exported at 2160x1350 (scripts/sources/vault-workflow).
Buttons only turn active once their condition is met, text is typed into fields,
dropdowns open before a value is chosen, and the review screen scrolls to the
routing preview before publishing.

Usage: python3 scripts/make-vault-workflow-video.py <out dir> [debug]
Writes <out dir>/workflow.mp4 and <out dir>/poster.webp.
Copy them to public/case-studies/vault/workflow-cursor.mp4 and workflow.webp.
"""
import math, os, random, subprocess, sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "sources", "vault-workflow")
OUT = sys.argv[1]
DEBUG = len(sys.argv) > 2
W, H, FPS = 1920, 1200, 30
K = W / 2160  # sources are 2160x1350
random.seed(7)

def load(name):
    return Image.open(os.path.join(SRC, name + ".webp")).convert("RGB")

NAMES = ["list", "chooserEmpty", "chooserOne", "sel0", "sel1", "sel2", "sel3", "routeEmpty", "routeStep",
         "deptMenu", "deptMenuHover", "routeDept", "routeAssignee", "deadlineMenu", "deadlineMenuHover", "routeFull",
         "route2Empty", "route2Full", "route3Empty", "route3Full", "review", "reviewNamed", "listDone"]
S = {n: load(n) for n in NAMES}
CONTENT = Image.open(os.path.join(SRC, "reviewContent.webp")).convert("RGBA")
VIEWPORT = (320, 495, 1841, 1107)  # review body that scrolls, in source px
MAX_SCROLL = CONTENT.height - (VIEWPORT[3] - VIEWPORT[1])

# Click targets, in source px (centres).
T = {
    "create": (1981, 228), "oneTime": (1060, 574), "start": (1388, 973),
    "checks": [(355, 603), (355, 681), (355, 759)], "continue": (1787, 1207),
    "firstStep": (1080, 925), "dept": (1420, 708), "deptOption": (1330, 778),
    "assignee": (1420, 819), "deadline": (1420, 930), "deadlineOption": (1350, 1054),
    "addStep": (496, 1032), "review": (1798, 1207), "name": (1000, 621), "publish": (1797, 1207),
}
ASSIGNEE_FIELD = (1222, 794, 1838, 844)  # right-panel input that takes typing
NAME_FIELD = (382, 593, 1779, 649)

# --- Typing ----------------------------------------------------------------
def text_regions(empty, full):
    """Boxes where `full` differs from `empty`, split into separate fields."""
    d = ImageChops.difference(empty, full).convert("L").point(lambda v: 255 if v > 24 else 0)
    box = d.getbbox()
    if not box:
        return []
    cols = [d.crop((x, box[1], x + 1, box[3])).getbbox() is not None for x in range(box[0], box[2])]
    regions, start, gap = [], None, 0
    for i, on in enumerate(cols + [False] * 80):
        x = box[0] + i
        if on:
            start = x if start is None else start
            gap = 0
        elif start is not None:
            gap += 1
            if gap > 70:
                x1 = x - gap + 1
                sub = d.crop((start, box[1], x1, box[3])).getbbox()
                regions.append((start, box[1] + sub[1], x1, box[1] + sub[3]))
                start, gap = None, 0
    return regions

def ink_gaps(img, r, bg):
    """Columns inside region r with no text ink: safe places to cut while typing."""
    out = []
    for x in range(r[0], r[2] + 1):
        strip = img.crop((x, r[1], x + 1, r[3]))
        col = strip.get_flattened_data() if hasattr(strip, "get_flattened_data") else strip.getdata()
        if all(sum(abs(a - b) for a, b in zip(p, bg)) < 40 for p in col):
            out.append(x)
    return out

class Typing:
    """Reveal the text that differs between two frames, a character at a time."""
    def __init__(self, empty, full, field, text, swap_footer=False):
        self.empty, self.full, self.field, self.text = empty, full, field, text
        self.regions = []
        for r in text_regions(empty, full):
            if swap_footer and r[1] > 1150:  # footer buttons switch on the first keystroke
                self.regions.append(("swap", (r[0] - 4, r[1] - 4, r[2] + 4, r[3] + 4), None, None))
                continue
            r = (r[0] - 3, r[1] - 8, r[2] + 3, r[3] + 8)  # full line height, so no placeholder ascenders survive
            bg = full.getpixel((r[2] + 6, (r[1] + r[3]) // 2))
            gaps = ink_gaps(full, (r[0], r[1], r[2], r[3]), bg)
            # Start of each glyph run: where ink begins after a gap.
            starts = [g for g in gaps if g + 1 not in gaps] + [r[2]]
            self.regions.append(("text", r, bg, starts))

    def frame(self, n):
        """n characters typed; returns (image, caret x in the focused field)."""
        img = self.empty.copy()
        caret = None
        frac = n / max(1, len(self.text))
        for kind, r, bg, starts in self.regions:
            if kind == "swap":
                if n > 0:
                    img.paste(self.full.crop(r), r[:2])
                continue
            if n == 0:
                if r[0] >= self.field[0] and r[2] <= self.field[2] + 4:
                    caret = r[0] + 2
                continue
            cut = starts[min(len(starts) - 1, max(1, round(frac * (len(starts) - 1))))] if n < len(self.text) else r[2]
            ImageDraw.Draw(img).rectangle(r, fill=bg)
            img.paste(self.full.crop((r[0], r[1], cut, r[3])), r[:2])
            if r[0] >= self.field[0] and r[2] <= self.field[2] + 4:
                caret = cut + 1
        return img, caret

# --- Cursor: a macOS-style arrow, black with a white rim and a soft shadow ---
def make_cursor():
    SS = 8
    pts = [(0, 0), (0, 21.5), (5.0, 16.6), (8.4, 24.4), (11.6, 23.0), (8.3, 15.4), (15.2, 15.4)]
    pad = 10
    size = (32 + pad) * SS
    shape = Image.new("L", (size, size), 0)
    ImageDraw.Draw(shape).polygon([((x + pad / 2) * SS, (y + pad / 2) * SS) for x, y in pts], fill=255)
    rim = shape.filter(ImageFilter.MaxFilter(2 * round(1.55 * SS) + 1))
    shadow = rim.filter(ImageFilter.GaussianBlur(2.2 * SS)).point(lambda v: v * 0.42)
    shadow = ImageChops.offset(shadow, 0, round(1.3 * SS))
    c = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    c.paste((0, 0, 0, 255), (0, 0), shadow)
    c.paste((255, 255, 255, 255), (0, 0), rim)
    c.paste((14, 14, 16, 255), (0, 0), shape)
    scale = 1.36  # ~33px tall on a 1920 frame, like a 1x pointer on a 1440 screen
    px = round((32 + pad) * scale)
    return c.resize((px, px), Image.LANCZOS), (pad / 2) * scale

CURSOR, HOT = make_cursor()

def ease(t):
    return 4 * t ** 3 if t < .5 else 1 - (-2 * t + 2) ** 3 / 2

def path(a, b, t, bend):
    e = ease(t)
    x, y = a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e
    dx, dy = b[0] - a[0], b[1] - a[1]
    n = math.hypot(dx, dy) or 1
    arc = math.sin(math.pi * e) * bend * n
    return (x - dy / n * arc, y + dx / n * arc)

# --- Timeline --------------------------------------------------------------
# Each frame: (image in source px, cursor pos in source px or None, ripple, caret x/field or None)
frames = []
pos = (1500, 760)

def add(img, p=None, ripple=None, caret=None):
    frames.append((img, p if p is not None else pos, ripple, caret))

def hold(img, secs, caret=None):
    for _ in range(round(secs * FPS)):
        add(img, caret=caret)

def move(img, to, secs, bend=None, caret=None):
    global pos
    a = pos
    dist = math.hypot(to[0] - a[0], to[1] - a[1])
    n = max(6, round(secs * FPS))
    b = (0.08 if dist > 300 else 0.04) if bend is None else bend
    if random.random() < .5:
        b = -b
    for i in range(n):
        add(img, path(a, to, (i + 1) / n, b), caret=caret)
    pos = to

def click(before, after, fade=0):
    """Mouse down on `before`; the next state shows on release."""
    for i in range(3):
        add(before, ripple=i / 9)
    if fade:
        for i in range(fade):
            add(Image.blend(before, after, (i + 1) / fade), ripple=(3 + i) / 9 if i < 6 else None)
        for i in range(fade, 6):
            add(after, ripple=(3 + i) / 9)
    else:
        for i in range(3, 9):
            add(after, ripple=i / 9)

def go(img, to, secs, after, dwell=0.18, fade=0):
    move(img, to, secs)
    hold(img, dwell)
    click(img, after, fade)

def type_text(t, field, cps=11):
    """Type t.text with a little rhythm; caret blinks while idle."""
    for _ in range(round(0.35 * FPS)):
        img, cx = t.frame(0)
        add(img, caret=(cx, field))
    n = 0
    while n < len(t.text):
        n += 1
        img, cx = t.frame(n)
        gap = 1 / cps * random.uniform(0.6, 1.5) + (0.12 if t.text[n - 1] == " " else 0)
        for _ in range(max(1, round(gap * FPS))):
            add(img, caret=(cx, field))
    img, cx = t.frame(len(t.text))
    for _ in range(round(0.4 * FPS)):
        add(img, caret=(cx, field))

def scroll_frame(base, y):
    img = base.copy()
    vx0, vy0, vx1, vy1 = VIEWPORT
    bg = base.getpixel((vx0 + 2, vy0 + 2))
    ImageDraw.Draw(img).rectangle((vx0, vy0, vx1 - 1, vy1 - 1), fill=bg)
    view = CONTENT.crop((0, round(y), CONTENT.width, round(y) + (vy1 - vy0)))
    img.paste(view, (vx0, vy0), view)
    return img

if DEBUG:
    os.makedirs(OUT, exist_ok=True)
    pairs = {"assignee1": (S["routeDept"], S["routeAssignee"]), "assignee2": (S["route2Empty"], S["route2Full"]),
             "assignee3": (S["route3Empty"], S["route3Full"]), "name": (S["review"], S["reviewNamed"])}
    for k, (a, b) in pairs.items():
        print(k, text_regions(a, b))
    im = S["sel0"].copy(); d = ImageDraw.Draw(im)
    for k, v in T.items():
        for q in (v if isinstance(v, list) else [v]):
            d.ellipse((q[0] - 9, q[1] - 9, q[0] + 9, q[1] + 9), outline=(255, 0, 0), width=3)
    im.save(os.path.join(OUT, "dbg-targets.png"))
    c = Image.new("RGBA", (200, 200), (240, 240, 240, 255)); c.alpha_composite(CURSOR.resize((CURSOR.width * 4, CURSOR.height * 4), Image.NEAREST), (10, 10))
    c.save(os.path.join(OUT, "dbg-cursor.png"))
    sys.exit()

# 1. Workflows list: open the builder.
hold(S["list"], 0.7)
go(S["list"], T["create"], 1.0, S["chooserEmpty"], fade=5)
# 2. Choose how it runs: nothing is picked until the cursor picks it.
hold(S["chooserEmpty"], 0.6)
go(S["chooserEmpty"], T["oneTime"], 0.75, S["chooserOne"])
hold(S["chooserOne"], 0.35)
go(S["chooserOne"], T["start"], 0.6, S["sel0"], fade=4)
# 3. Select documents: Continue wakes up with the first tick.
hold(S["sel0"], 0.5)
sels = [S["sel0"], S["sel1"], S["sel2"], S["sel3"]]
for i, cb in enumerate(T["checks"]):
    go(sels[i], cb, 0.8 if i == 0 else 0.38, sels[i + 1], dwell=0.12)
hold(S["sel3"], 0.3)
go(S["sel3"], T["continue"], 0.85, S["routeEmpty"])
# 4. Routing: build the first step field by field.
hold(S["routeEmpty"], 0.5)
go(S["routeEmpty"], T["firstStep"], 0.7, S["routeStep"])
hold(S["routeStep"], 0.4)
go(S["routeStep"], T["dept"], 0.7, S["deptMenu"])
hold(S["deptMenu"], 0.3)
move(S["deptMenu"], T["deptOption"], 0.4)
hold(S["deptMenuHover"], 0.25)
click(S["deptMenuHover"], S["routeDept"])
hold(S["routeDept"], 0.25)
go(S["routeDept"], T["assignee"], 0.5, S["routeDept"])
type_text(Typing(S["routeDept"], S["routeAssignee"], ASSIGNEE_FIELD, "Jordan Lee"), ASSIGNEE_FIELD)
go(S["routeAssignee"], T["deadline"], 0.5, S["deadlineMenu"])
hold(S["deadlineMenu"], 0.3)
move(S["deadlineMenu"], T["deadlineOption"], 0.4)
hold(S["deadlineMenuHover"], 0.25)
click(S["deadlineMenuHover"], S["routeFull"])
hold(S["routeFull"], 0.6)
# Step 2: a reviewer.
go(S["routeFull"], T["addStep"], 0.9, S["route2Empty"])
hold(S["route2Empty"], 0.4)
go(S["route2Empty"], T["assignee"], 0.85, S["route2Empty"])
type_text(Typing(S["route2Empty"], S["route2Full"], ASSIGNEE_FIELD, "Ada Moss"), ASSIGNEE_FIELD)
# Step 3: a signatory outside the workspace.
go(S["route2Full"], T["addStep"], 0.85, S["route3Empty"])
hold(S["route3Empty"], 0.4)
go(S["route3Empty"], T["assignee"], 0.85, S["route3Empty"])
type_text(Typing(S["route3Empty"], S["route3Full"], ASSIGNEE_FIELD, "d.hart@example.com", ), ASSIGNEE_FIELD, cps=14)
hold(S["route3Full"], 0.3)
go(S["route3Full"], T["review"], 0.8, S["review"])
# 5. Review & publish: Publish stays off until the workflow has a name.
hold(S["review"], 0.6)
go(S["review"], T["name"], 0.8, S["review"])
type_text(Typing(S["review"], S["reviewNamed"], NAME_FIELD, "Lyntex Export — March 2025", swap_footer=True), NAME_FIELD, cps=13)
# Scroll down to the routing preview, which reflects the three steps just built.
move(S["reviewNamed"], (1180, 880), 0.6)
hold(S["reviewNamed"], 0.2)
n = round(1.3 * FPS)
for i in range(n):
    add(scroll_frame(S["reviewNamed"], MAX_SCROLL * ease((i + 1) / n)))
bottom = scroll_frame(S["reviewNamed"], MAX_SCROLL)
hold(bottom, 0.3)
move(bottom, (1000, 860), 0.9, bend=0.02)   # read along the route
hold(bottom, 0.5)
go(bottom, T["publish"], 0.85, S["listDone"], fade=5)
hold(S["listDone"], 0.6)
move(S["listDone"], (900, 420), 0.9)        # the new workflow sits at the top
hold(S["listDone"], 1.4)

# --- Write frames ----------------------------------------------------------
os.makedirs(OUT, exist_ok=True)
enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-preset", "slow", "-movflags", "+faststart", "-an", os.path.join(OUT, "workflow.mp4")], stdin=subprocess.PIPE)
cache = {}
for i, (img, p, ripple, caret) in enumerate(frames):
    key = id(img)
    if key not in cache:
        cache.clear()
        cache[key] = img.resize((W, H), Image.LANCZOS)
    fr = cache[key].copy().convert("RGBA")
    if i == 0 or frames[i - 1][0] is not img:
        changed = i
    if caret and caret[0] is not None and ((i - changed) < 15 or ((i - changed) // 15) % 2 == 0):  # solid while typing, then blinks
        cx, field = caret
        y0, y1 = field[1] + 15, field[3] - 15
        ImageDraw.Draw(fr).rectangle((round(cx * K), round(y0 * K), round(cx * K) + 1, round(y1 * K)), fill=(36, 35, 34, 255))
    q = (p[0] * K, p[1] * K)
    if ripple is not None and ripple < 1:
        layer = Image.new("RGBA", fr.size, (0, 0, 0, 0))
        r = 6 + 18 * ease(ripple)
        ImageDraw.Draw(layer).ellipse((q[0] - r, q[1] - r, q[0] + r, q[1] + r), fill=(20, 22, 40, round(46 * (1 - ripple))))
        fr = Image.alpha_composite(fr, layer)
    fr.alpha_composite(CURSOR, (round(q[0] - HOT), round(q[1] - HOT)))
    enc.stdin.write(fr.convert("RGB").tobytes())
    if i == 0:
        cache[key].save(os.path.join(OUT, "poster.webp"), quality=88)
enc.stdin.close(); enc.wait()
print(len(frames), "frames,", round(len(frames) / FPS, 1), "s")
