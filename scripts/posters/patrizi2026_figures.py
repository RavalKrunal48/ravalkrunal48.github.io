"""Poster assets for raval2024linindeplr: Patrizi, Raval, Manni, Speleers, "Comparison of refinement strategies
for LR B-splines: Local linear independence and shape regularity" (under review, CMAME). Everything is taken
from the submitted manuscript itself.

  cs2-solution.png      case study 2, exact solution (6), top view of Fig. 15 (inside the axes only)
  cs2-structured.png    final LR meshes of case study 2, coloured by chunkiness: Fig. 16(c), (b), (a)
  cs2-n2s2.png
  cs2-eg.png
  cs0-dependent-a.png   case study 0, Fig. 11(b): structured mesh, p = (4, 4); each panel marks in red the support
  cs0-dependent-b.png   of one of the two LR B-splines that are combinations of the others; written to the
                        comparisons folder (third argument) for the paper page
  figures.json          Fig. 17 convergence curves as (log10 dof, log10 L-infinity error) read from the PDF's
                        vector paths, and the chunkiness colour bar of Figs. 9-23 (colour stops, sampled)

Usage (packages pymupdf, numpy, pillow):
    python scripts/posters/patrizi2026_figures.py <manuscript.pdf> src/assets/posters/raval2024linindeplr src/assets/comparisons/raval2024linindeplr
"""
import io, json, os, sys
import numpy as np
import pymupdf
from PIL import Image

pdf, out = sys.argv[1], sys.argv[2]
cmp_out = sys.argv[3] if len(sys.argv) > 3 else out
os.makedirs(out, exist_ok=True)
os.makedirs(cmp_out, exist_ok=True)
doc = pymupdf.open(pdf)


def render(page, clip, dpi):
    pix = doc[page - 1].get_pixmap(clip=pymupdf.Rect(*clip), dpi=dpi, alpha=False)
    return Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')


def runs(mask):
    """Start/end indices of the True runs in a 1-D mask."""
    d = np.diff(np.r_[0, mask.astype(int), 0])
    return list(zip(np.where(d == 1)[0], np.where(d == -1)[0]))


def panels(im, min_width=100, thresh=235):
    """Split a strip of square plots by their white gaps; returns crops of the non-white columns."""
    a = np.asarray(im).min(2) < thresh
    cols = [(s, e) for s, e in runs(a.sum(0) > a.shape[0] * 0.3) if e - s >= min_width]
    crops = []
    for s, e in cols:
        rows = runs(a[:, s:e].sum(1) > (e - s) * 0.3)
        r0, r1 = max(rows, key=lambda r: r[1] - r[0])
        crops.append(im.crop((s, r0, e, r1)))
    return crops


# Fig. 16: three final meshes of case study 2, in the paper's order (a) EG, (b) N2S2, (c) structured
meshes = panels(render(21, (55, 135, 545, 300), 600))
assert len(meshes) == 3, len(meshes)
for name, im in zip(('eg', 'n2s2', 'structured'), meshes):
    im.resize((900, round(900 * im.height / im.width)), Image.LANCZOS).save(os.path.join(out, f'cs2-{name}.png'), optimize=True)

# Fig. 15, right: the top view. Keep the coloured domain square inside the axes.
xref = [i for i in doc[19].get_image_info(xrefs=True) if i['bbox'][0] > 300][0]['xref']
top = Image.open(io.BytesIO(pymupdf.Pixmap(doc, xref).tobytes('png'))).convert('RGB')
a = np.asarray(top).astype(int)
sat = a.max(2) - a.min(2) > 60                       # coloured pixels (parula), not the white page or grey axes
ys, xs = np.where(sat)
top = top.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
top.resize((640, round(640 * top.height / top.width)), Image.LANCZOS).save(os.path.join(out, 'cs2-solution.png'), optimize=True)

# Fig. 11(b): the two structured-mesh panels with the dependent supports in red (vector drawing in the PDF)
dep = panels(render(17, (215, 98, 530, 265), 600))
assert len(dep) == 2, len(dep)
for name, im in zip(('a', 'b'), dep):
    im.resize((600, round(600 * im.height / im.width)), Image.LANCZOS).save(os.path.join(cmp_out, f'cs0-dependent-{name}.png'), optimize=True)

# Fig. 17: convergence curves from the vector paths. Axes calibrated on the tick grid lines:
# y = 533.3 at 1e-5 ... 382.0 at 1e1 (25.217 per decade); x = 241.4 at 1e3, 302.1 at 1e4, 362.9 at 1e5.
COL = {'structured': (0.85, 0.325, 0.098), 'n2s2': (0.301, 0.745, 0.933), 'eg': (0.466, 0.674, 0.188)}
y_dec, y_m5 = (533.3 - 382.0) / 6, 533.3
x_dec, x_3 = (362.9 - 241.4) / 2, 241.4
curves = {}
for dr in doc[20].get_drawings():
    c, r = dr.get('color'), dr['rect']
    if not c or r.y0 < 360 or r.y1 > 540 or dr.get('fill') or r.x0 > 340 and r.y1 < 400:
        continue
    for k, v in COL.items():
        if all(abs(a - b) < 0.01 for a, b in zip(c, v)) and all(it[0] == 'l' for it in dr['items']) and len(dr['items']) > 4:
            pts = [dr['items'][0][1]] + [it[2] for it in dr['items']]
            curves[k] = [[round(3 + (p.x - x_3) / x_dec, 4), round(-5 + (y_m5 - p.y) / y_dec, 4)] for p in pts]
assert set(curves) == set(COL), curves.keys()

# Chunkiness colour bar (Fig. 16, top): sampled colours from 2*sqrt(2) to 2*sqrt(257), linear in sigma
xref = [i for i in doc[20].get_image_info(xrefs=True) if i['width'] > 5000][0]['xref']
bar = np.asarray(Image.open(io.BytesIO(pymupdf.Pixmap(doc, xref).tobytes('png'))).convert('RGB'))
row = bar[bar.shape[0] // 2]
stops = [[round(t, 3), '#%02x%02x%02x' % tuple(row[min(int(t * (len(row) - 1)), len(row) - 1)])] for t in np.linspace(0, 1, 17)]

json.dump({'convergence': curves, 'colorbar': stops}, open(os.path.join(out, 'figures.json'), 'w'), indent=1)
print('ok', {k: len(v) for k, v in curves.items()}, [m.size for m in meshes], top.size, [d.size for d in dep])
