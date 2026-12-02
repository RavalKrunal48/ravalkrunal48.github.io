"""Poster assets for raval2024tchebycheffianLR (Raval, Manni, Speleers, CMAME 430, 2024), taken from the
paper itself (public/assets/pdf), case study 1: Poisson problem with a sharp layer along an arc.

  * meshes.json        the LR-meshes M0, M2, M4 (Fig. 12) and M5 (Fig. 13) as axis-aligned segments on the
                       dyadic 1/256 grid, recovered from the figures' line pixels (checked: the redrawn meshes
                       cover the original line pixels exactly, within 2 px)
  * solution.png       the approximate solution of Fig. 13 (parula, as in the paper), cut out of its axes

Usage (packages pymupdf, numpy, pillow):
    python scripts/posters/raval2024_figures.py src/assets/posters/raval2024tchebycheffianLR
"""
import json, os, sys
import numpy as np
import pymupdf
from PIL import Image

PDF = os.path.join(os.path.dirname(__file__), '..', '..', 'public', 'assets', 'pdf',
                   'Adaptive Isogeometric Analysis Based on Locally Refined Tchebycheffian B-Splines.pdf')
X0, Y0, SIDE, N = 819, 126.5, 1376, 256        # mesh square in the stitched figure: border centres, side, grid


def figure(doc, xrefs):
    """Each mesh figure is stored as four tiles (left-top, right-top, left-bottom, right-bottom)."""
    lt, rt, lb, rb = [Image.open(__import__('io').BytesIO(pymupdf.Pixmap(doc, x).tobytes('png'))).convert('L') for x in xrefs]
    im = Image.new('L', (lt.width + rt.width, lt.height + lb.height), 255)
    im.paste(lt, (0, 0)); im.paste(rt, (lt.width, 0)); im.paste(lb, (0, lt.height)); im.paste(rb, (lt.width, lt.height))
    return np.asarray(im) < 128


def segments(D):
    t = np.linspace(0.2, 0.8, 7)
    X = lambda u: X0 + SIDE * u
    Y = lambda v: Y0 + SIDE * (1 - v)

    def frac(xs, ys, vertical):
        xs = np.clip(np.round(xs).astype(int), 1, D.shape[1] - 2); ys = np.clip(np.round(ys).astype(int), 1, D.shape[0] - 2)
        if vertical: return (D[ys, xs] | D[ys, xs + 1] | D[ys, xs - 1]).mean()
        return (D[ys, xs] | D[ys + 1, xs] | D[ys - 1, xs]).mean()

    segs = []
    for o in 'vh':
        for k in range(N + 1):
            run = None
            for j in range(N):
                s = (j + t) / N
                on = frac(np.full_like(s, X(k / N)), Y(s), True) >= 0.85 if o == 'v' else frac(X(s), np.full_like(s, Y(k / N)), False) >= 0.85
                if on and run is None: run = j
                if (not on or j == N - 1) and run is not None:
                    segs.append([o, k, run, j + 1 if on else j]); run = None
    return segs


if __name__ == '__main__':
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    doc = pymupdf.open(PDF)

    def xrefs(page):
        return [info[0] for info in doc[page - 1].get_images(full=True)]

    p25, p26 = xrefs(25), xrefs(26)
    tiles = {'M0': p25[0:4], 'M2': p25[4:8], 'M4': p25[8:12], 'M5': p26[0:4]}   # stored as rt, lt, rb, lb
    meshes = {}
    for name, (rt, lt, rb, lb) in tiles.items():
        meshes[name] = segments(figure(doc, [lt, rt, lb, rb]))
        print(name, len(meshes[name]), 'segments')
    with open(os.path.join(out, 'meshes.json'), 'w') as f:
        json.dump({'N': N, **meshes}, f, separators=(',', ':'))

    # Fig. 13 (right): keep the coloured surface, drop the grey axes, ticks and labels
    pix = pymupdf.Pixmap(doc, p26[4])
    im = Image.frombytes('RGB', (pix.width, pix.height), pix.samples) if pix.n == 3 else Image.open(__import__('io').BytesIO(pix.tobytes('png'))).convert('RGB')
    a = np.asarray(im).astype(float) / 255
    mx, mn = a.max(2), a.min(2)
    alpha = np.clip(((mx - mn) / np.maximum(mx, 1e-6) - 0.14) / 0.22, 0, 1)
    ys, xs = np.where(alpha > 0.5)
    rgba = Image.fromarray(np.dstack([np.asarray(im), (alpha * 255).astype(np.uint8)]), 'RGBA')
    rgba.crop((xs.min() - 3, ys.min() - 3, xs.max() + 4, ys.max() + 4)).save(os.path.join(out, 'solution.png'), optimize=True)
    print('wrote meshes.json and solution.png to', out)
