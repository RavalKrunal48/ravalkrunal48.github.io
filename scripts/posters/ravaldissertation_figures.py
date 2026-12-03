# Crops from the thesis, Chapter 5 (non-uniform degree LR B-splines), for the thesis page.
# Raster figures are re-assembled from their embedded tiles (the PDF splits each into 2 x 2 tiles), at native resolution;
# vector plots are rendered at high resolution. Then trimmed of white margins and downscaled to at most 1200 px wide.
# usage: python -I crops.py <thesis.pdf> <outdir>
import sys, os
import pymupdf
from PIL import Image, ImageChops
import io

pdf, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
d = pymupdf.open(pdf)


def img(xref):
    pix = pymupdf.Pixmap(d, xref)
    if pix.alpha or pix.n > 3:
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
    return Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')


def stitch(tl, tr, bl, br):
    a, b, c, e = img(tl), img(tr), img(bl), img(br)
    W, H = a.width + b.width, a.height + c.height
    im = Image.new('RGB', (W, H), 'white')
    im.paste(a, (0, 0)); im.paste(b, (a.width, 0)); im.paste(c, (0, a.height)); im.paste(e, (a.width, a.height))
    return im


def trim(im, pad=6, thresh=245):
    g = im.convert('L').point(lambda v: 255 if v > thresh else 0)
    bbox = ImageChops.invert(g).getbbox()
    if not bbox:
        return im
    x0, y0, x1, y1 = bbox
    return im.crop((max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad)))


def render(page, clip, dpi=400):
    pix = d[page - 1].get_pixmap(clip=pymupdf.Rect(*clip), dpi=dpi)
    return Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')


def save(im, name, maxw=1200):
    im = trim(im)
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    im.save(os.path.join(out, name + '.png'), optimize=True)
    print(name, im.size)


# Fig. 5.11 (page 143): LR-meshes of case study 10, coloured by degree (tiles: top-left, top-right, bottom-left, bottom-right)
save(stitch(4562, 4561, 4564, 4563), 'cs10-mesh-hp')      # (a) M8, hp-refined, p = {2, 6}
save(stitch(4569, 4568, 4571, 4570), 'cs10-mesh-h2')      # (b) M6, h-refined, p = 2
save(stitch(4576, 4575, 4578, 4577), 'cs10-mesh-h6')      # (c) M5, h-refined, p = 6
# Fig. 5.12 (page 144): the hp solution, 3D view and seen from above
save(img(4591), 'cs10-solution-3d')
save(img(4598), 'cs10-solution-top')
# Figs. 5.2-5.3 (pages 131-132): the colour-by-degree meshes of the constructive hp-refinement example
save(render(131, (43, 61, 124, 142), 500), 'ex-m0')    # M0, p = 2 (raster fill + vector grid)
save(stitch(3921, 3920, 3923, 3922), 'ex-m1')             # M1, p = {2, 3}
save(stitch(3942, 3962, 3944, 3964), 'ex-m2')             # M2, p = {2, 3}
save(stitch(3963, 3962, 3965, 3964), 'ex-m3')             # M3, p = {2, 4}

# Fig. 5.10 (page 141): case study 9, vector plots; clip each panel above its caption
pg = d[140]
def above(caption, top):
    r = pg.search_for(caption)[0]
    return (20, top, 425, r.y0 - 2)
a = pg.search_for('(a) Relative error')[0]
b = pg.search_for('(b) Relative error')[0]
save(render(141, (60, 60, 425, a.y0 - 2), 500), 'cs9-error-dof')
save(render(141, (20, a.y1 + 8, 222, b.y0 - 2), 500), 'cs9-error-nqp')
