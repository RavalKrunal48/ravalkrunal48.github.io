"""Poster assets for biliotti2026datadriven (Biliotti, Bracco, Giannelli, Raval, Computer-Aided Design 199, 2026),
taken from the paper itself (CC BY 4.0). Two of its examples: the wind turbine (Section 5.3.3) and the human head
(Section 5.1.2).

  turbine-features.png  the 9,384 parameterised points of Fig. 15 (right) with the detected feature points in red,
                        redrawn from the PDF's vector dots (the poster's turbine input picture is supplied separately)
  turbine-mesh.png      the anisotropic LR mesh of Fig. 18(l), lines only (transparent background)
  turbine-surface.png   the anisotropic LR B-spline surface of Fig. 18(c), background removed
  face-points.png       the head point cloud of Fig. 8(a, left), dots only
  face-features.png     its parameterisation with the detected feature points, Fig. 8(b, left), inside the frame
  face-mesh.png         the NFD mesh of Fig. 9(f), lines only
  face-surface.png      the NFD LR B-spline model of Fig. 9(d), background removed

Usage (packages pymupdf, numpy, scipy, pillow):
    python scripts/posters/biliotti2026_figures.py <paper.pdf> src/assets/posters/biliotti2026datadriven
"""
import io, os, sys
import numpy as np
import pymupdf
from PIL import Image, ImageDraw
from scipy import ndimage


def page_image(doc, page, k=0):
    xref = doc[page - 1].get_images(full=True)[k][0]
    return Image.open(io.BytesIO(pymupdf.Pixmap(doc, xref).tobytes('png'))).convert('RGB')


def content_box(im, region, pad=4, thresh=235):
    """Bounding box of the non-white pixels inside region (x0, y0, x1, y1)."""
    sub = np.asarray(im.crop(region).convert('L')) < thresh
    ys, xs = np.where(sub)
    x0, y0 = region[0] + xs.min() - pad, region[1] + ys.min() - pad
    return (max(x0, 0), max(y0, 0), min(region[0] + xs.max() + pad + 1, im.width), min(region[1] + ys.max() + pad + 1, im.height))


def lines_only(im):
    """Black lines on white -> black on transparent (alpha from darkness)."""
    g = np.asarray(im.convert('L')).astype(float)
    alpha = np.clip((255 - g) * 1.15, 0, 255).astype(np.uint8)
    return Image.fromarray(np.dstack([np.zeros_like(alpha)] * 3 + [alpha]), 'RGBA')


def colour_dots(im):
    """Coloured (or dark) dots on white -> same colours on transparent."""
    a = np.asarray(im).astype(float)
    alpha = np.clip((255 - a.min(2)) * 1.3, 0, 255).astype(np.uint8)
    return Image.fromarray(np.dstack([np.asarray(im), alpha]), 'RGBA')


def cut_out(im, thresh=246):
    """Shaded object on white -> object on transparent: remove the white area connected to the border."""
    a = np.asarray(im)
    white = a.min(2) >= thresh
    lab, _ = ndimage.label(white)
    border = set(np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) - {0}
    bg = np.isin(lab, list(border))
    alpha = ndimage.gaussian_filter((~bg).astype(float), 0.6)
    return Image.fromarray(np.dstack([a, (alpha * 255).astype(np.uint8)]), 'RGBA')


def turbine_dots(doc, out, size=640, ss=3):
    """Fig. 15 (right): vector dots inside the frame x 377.2..489.5, y 272.6..384.9 (page points)."""
    x0, y0, side = 377.2, 272.6, 112.3
    blue, red = [], []
    for d in doc[15].get_drawings():
        f, r = d.get('fill'), d['rect']
        if f and r.width < 3 and r.x0 > 365:
            c = ((r.x0 + r.x1) / 2 - x0) / side, ((r.y0 + r.y1) / 2 - y0) / side
            (blue if f[2] > 0.9 and f[0] < 0.1 else red if f[0] > 0.9 and f[2] < 0.1 else []).append(c)
    S = size * ss
    for name, layers in [('turbine-features.png', [(blue, (0, 0, 255), 1.15), (red, (255, 0, 0), 3.4)])]:
        im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); dr = ImageDraw.Draw(im)
        for pts, col, rad in layers:
            r = rad * ss
            for u, v in pts:
                dr.ellipse([u * S - r, v * S - r, u * S + r, v * S + r], fill=col + (255,))
        im.resize((size, size), Image.LANCZOS).save(os.path.join(out, name), optimize=True)
    return len(blue), len(red)


if __name__ == '__main__':
    pdf, out = sys.argv[1], sys.argv[2]
    os.makedirs(out, exist_ok=True)
    doc = pymupdf.open(pdf)
    print('turbine dots (blue, red):', turbine_dots(doc, out))

    f18 = page_image(doc, 18, 0)                      # Fig. 18, 1820 x 1647, panels with their labels below
    cut_out(f18.crop(content_box(f18, (1290, 0, 1820, 262)))).save(os.path.join(out, 'turbine-surface.png'), optimize=True)
    lines_only(f18.crop(content_box(f18, (1300, 1150, 1760, 1595), pad=1))).save(os.path.join(out, 'turbine-mesh.png'), optimize=True)

    f8 = page_image(doc, 9, 0)                        # Fig. 8, 1581 x 413: head and ogre clouds, then parameterisations
    colour_dots(f8.crop(content_box(f8, (0, 0, 260, 413)))).save(os.path.join(out, 'face-points.png'), optimize=True)
    fr = content_box(f8, (700, 0, 1115, 413), pad=0)  # the framed square; keep the inside, drop the frame
    colour_dots(f8.crop((fr[0] + 4, fr[1] + 4, fr[2] - 4, fr[3] - 4))).save(os.path.join(out, 'face-features.png'), optimize=True)

    f9 = page_image(doc, 10, 0)                       # Fig. 9, 1616 x 971: EB (top) and NFD (bottom) rows
    cut_out(f9.crop(content_box(f9, (0, 560, 320, 971)))).save(os.path.join(out, 'face-surface.png'), optimize=True)
    lines_only(f9.crop(content_box(f9, (1190, 560, 1616, 971), pad=1))).save(os.path.join(out, 'face-mesh.png'), optimize=True)
    for f in sorted(os.listdir(out)):
        if f.endswith('.png'):
            print(f, Image.open(os.path.join(out, f)).size)
