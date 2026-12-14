import sys, random, math, glob
from PIL import Image, ImageDraw, ImageFilter, ImageOps, ImageEnhance
L='/Users/mac/GitHub/continuity/public/assets/landing/'
OUT=sys.argv[1]
W,H=1600,1510
def hexc(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))

def cover_fit(im,w,h):
    return ImageOps.fit(im.convert('RGB'),(w,h),Image.LANCZOS,centering=(0.5,0.35))

def halftone(src, bg, ink, cell=11, gain=1.15, rot=0):
    """Print-style halftone: brighter areas -> bigger ink dots."""
    g=ImageOps.autocontrast(src.convert('L'),cutoff=1)
    if rot: g=g.rotate(rot,expand=True,resample=Image.BICUBIC)
    gw,gh=g.size
    small=g.resize((gw//cell+1,gh//cell+1),Image.BOX)
    S=3  # supersample for smooth dots
    canvas=Image.new('RGB',(gw*S,gh*S),bg); d=ImageDraw.Draw(canvas)
    px=small.load()
    for j in range(small.size[1]):
        for i in range(small.size[0]):
            v=px[i,j]/255
            r=cell*S*0.5*min(1.0,math.sqrt(v)*gain)
            if r<0.6*S: continue
            cx,cy=(i+0.5)*cell*S,(j+0.5)*cell*S
            d.ellipse((cx-r,cy-r,cx+r,cy+r),fill=ink)
    canvas=canvas.resize((gw,gh),Image.LANCZOS)
    if rot:
        canvas=canvas.rotate(-rot,resample=Image.BICUBIC)
        cw,ch=canvas.size; ow,oh=src.size
        canvas=canvas.crop(((cw-ow)//2,(ch-oh)//2,(cw-ow)//2+ow,(ch-oh)//2+oh))
    return canvas

def vignette(im, strength=0.75, center=(0.5,0.52), color=(0,0,0), radius=0.62):
    w,h=im.size
    m=Image.new('L',(w,h),0); d=ImageDraw.Draw(m)
    # radial mask: 0 at centre -> 255 at edges
    big=Image.radial_gradient('L').resize((int(w*radius*2.2),int(h*radius*2.2)))
    mask=Image.new('L',(w,h),255)
    mask.paste(big,(int(w*center[0]-big.size[0]/2),int(h*center[1]-big.size[1]/2)))
    mask=mask.point(lambda v:int(v*strength))
    return Image.composite(Image.new('RGB',(w,h),color),im,mask)

def glow(im, center, color, radius, alpha):
    w,h=im.size
    g=Image.radial_gradient('L').resize((int(radius*2),int(radius*2)))
    g=ImageOps.invert(g).point(lambda v:int(v*alpha/255))
    layer=Image.new('RGB',(w,h),color); mask=Image.new('L',(w,h),0)
    mask.paste(g,(int(center[0]-radius),int(center[1]-radius)))
    return Image.composite(layer,im,mask)

def grain(im, amount=10, seed=7):
    random.seed(seed)
    n=Image.effect_noise(im.size,amount*3).convert('RGB')
    return Image.blend(im, Image.blend(im,n,0.5), 0.12)

# --- Scene 1: the reader's own shelf, upright and in order, violet halftone ---
def soft_glow(im, center, color, rx, ry, alpha):
    w,h=im.size; m=Image.new('L',(w,h),0)
    ImageDraw.Draw(m).ellipse((center[0]-rx,center[1]-ry,center[0]+rx,center[1]+ry),fill=alpha)
    m=m.filter(ImageFilter.GaussianBlur(max(rx,ry)*0.45))
    return Image.composite(Image.new('RGB',(w,h),color),im,m)
ab2=[f for f in glob.glob('/Users/mac/GitHub/continuity/.continuity/panel-*/**/*',recursive=True) if 'c63b1a37c158cd80082246' in f][0]
grid=[L+'imgRectangle14432.png',L+'imgRectangle14443.png',ab2,L+'imgRectangle14433.png',
      L+'imgRectangle14442.png',L+'imgRectangle14441.png',L+'imgRectangle14444.png',L+'imgRectangle14451.png',
      L+'imgRectangle14437.png',L+'imgRectangle14445.png',L+'imgRectangle14436.png',L+'imgRectangle14452.png',
      L+'imgRectangle14450.png',L+'imgRectangle14454.png',L+'imgRectangle14439.png',L+'imgRectangle14435.png']
shelf=Image.new('RGB',(W,H),'#0f0d1c')
cw,ch,gx,gy=330,507,44,52
cols=4; ox=(W-(cols*cw+(cols-1)*gx))//2; oy=-140
for i,f in enumerate(grid):
    r,c=divmod(i,cols)
    shelf.paste(cover_fit(Image.open(f),cw,ch),(ox+c*(cw+gx),oy+r*(ch+gy)))
s1=halftone(ImageEnhance.Contrast(shelf).enhance(1.25),'#100d20','#8372ff',cell=8,gain=1.05,rot=45)
s1=soft_glow(s1,(W*0.5,H*0.55),hexc('#120f24'),430,620,210)
s1=soft_glow(s1,(W*0.5,-H*0.05),hexc('#6a55ff'),900,420,70)
s1=soft_glow(s1,(W*0.5,H*1.05),hexc('#0b0916'),1000,420,200)
grain(s1).save(OUT+'/android-scene-my-comics.webp',quality=86)

# --- Scene 2: Iron Man (2026), the Journey on screen, amber duotone halftone ---
# The cover is cut from the Journey screen captured on the handset (scripts/sources).
import os
bat=Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'sources','iron-man-2026-cover.png')).convert('RGB')
bw=int(W*1.0); bh=int(bat.size[1]*bw/bat.size[0])
bat=bat.resize((bw,bh),Image.LANCZOS)
ox=(bw-W)//2; oy=int((bh-H)*0.35)
bat=bat.crop((ox,oy,ox+W,oy+H))
# 45deg screen: a 15deg one reads as diagonal stripes and makes the lettering and bars look slanted.
s2=halftone(ImageEnhance.Contrast(bat).enhance(1.15),'#160c06','#f08a32',cell=13,gain=1.05,rot=45)
s2=glow(s2,(W*0.5,H*0.56),hexc('#160c06'),560,200)
s2=vignette(s2,0.6,color=hexc('#0e0704'))
grain(s2,seed=11).save(OUT+'/android-scene-place-kept.webp',quality=86)

# --- Scene 3: wall of covers, full colour, tilted. Every visible cover is one of a kind. ---
C='/Users/mac/GitHub/continuity/public/covers/'
A='/Users/mac/GitHub/continuity/.continuity/panel-corpus/'
import glob, hashlib
def pick(prefix):
    m=[f for f in glob.glob('/Users/mac/GitHub/continuity/.continuity/panel-*/**/*',recursive=True) if prefix in f]
    return m[0] if m else None
unique=[L+f for f in ['imgRectangle14432.png','imgRectangle14433.png','imgRectangle14434.png','imgRectangle14435.png','imgRectangle14436.png','imgRectangle14437.png','imgRectangle14438.png','imgRectangle14439.png','imgRectangle14441.png','imgRectangle14442.png','imgRectangle14443.png','imgRectangle14444.png','imgRectangle14445.png','imgRectangle14446.png','imgRectangle14447.png','imgRectangle14448.png','imgRectangle14449.png','imgRectangle14450.png','imgRectangle14451.png','imgRectangle14452.png','imgRectangle14453.png','imgRectangle14454.png','imgRectangle14455.png','imgRectangle14457.png','imgRectangle27.png','imgRectangle14440.png']]
unique+=[pick('c63b1a37c158cd80082246'), pick('37a603e6890543434ad65d')]
# Ultimate Spider-Man issues share one masthead and read as repeats, so only #1 (in the landing set) is used.
unique=[u for u in unique if u]
# guard against byte-identical files
seen=set(); pool=[]
for f in unique:
    h=hashlib.md5(open(f,'rb').read()).hexdigest()
    if h not in seen: seen.add(h); pool.append(f)
random.seed(21); random.shuffle(pool)
ANG=-14
cw,ch,gap=300,460,26
WW,WH=int(W*1.9),int(H*1.9)
wall=Image.new('RGB',(WW,WH),'#0d0c12')
cols=WW//(cw+gap)+1; rows=WH//(ch+gap)+1
cx0,cy0=WW/2,WH/2
a=math.radians(-ANG)  # PIL rotates counter-clockwise for positive angles
def visible(x,y):
    # cell corners -> rotated wall coords -> inside crop (with small margin)?
    for px,py in ((x,y),(x+cw,y),(x,y+ch),(x+cw,y+ch),(x+cw/2,y+ch/2)):
        dx,dy=px-cx0,py-cy0
        rx=cx0+dx*math.cos(a)-dy*math.sin(a); ry=cy0+dx*math.sin(a)+dy*math.cos(a)
        if (WW-W)/2-4<=rx<=(WW+W)/2+4 and (WH-H)/2-4<=ry<=(WH+H)/2+4: return True
    return False
cells=[(c*(cw+gap)+(r%2)*(cw//2)-cw//2, r*(ch+gap)) for r in range(rows) for c in range(cols+1)]
vis=[cell for cell in cells if visible(*cell)]
print('visible cells',len(vis),'unique covers',len(pool))
assert len(vis)<=len(pool), 'not enough unique covers'
for (x,y),f in zip(vis,pool):
    wall.paste(cover_fit(Image.open(f),cw,ch),(x,y))
wall=wall.rotate(ANG,resample=Image.BICUBIC,expand=False)
wx,wy=(WW-W)//2,(WH-H)//2
s3=wall.crop((wx,wy,wx+W,wy+H))
s3=ImageEnhance.Color(s3).enhance(1.05)
s3=ImageEnhance.Brightness(s3).enhance(0.62)
s3=glow(s3,(W*0.5,H*0.56),hexc('#0d0c12'),600,215)
s3=vignette(s3,0.7,color=hexc('#0a090e'))
grain(s3,seed=13).save(OUT+'/android-scene-library.webp',quality=86)
print('ok')
