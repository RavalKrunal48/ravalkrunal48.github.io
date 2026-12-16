"""Figure data for the poster of Eddargani, Manni, Raval, Speleers, "Accurate quadrature rules based on
Tchebycheffian splines and their use in IGA" (in preparation; the draft itself is not published on the site).

Writes figures.json with, read from the draft's vector graphics:
  fig2   Fig. 2: quadratic spline bases on [0, 1] with a knot at 1/2 (discontinuous, continuous, C1) and the
         nodes of their optimal rules (4, 3 and 2 nodes);
  fig3   Fig. 3: the TB-spline bases of four Tchebycheffian spline spaces on the knots 0, 0.2, ..., 1, with the
         optimal nodes and weights of Table 1 (numbers taken from the table text, cross-checked against the
         triangles drawn in the figure; a panel whose triangles disagree with the table is left out: in the
         draft of 4 Aug 2026 that is panel (d), W4).
Curves are normalised to the unit square (x right, y up) and thinned with Ramer-Douglas-Peucker.

Usage (packages pymupdf, numpy):
    python scripts/posters/eddargani_figures.py <draft.pdf> src/assets/posters/eddargani2026quadrature
"""
import json, os, re, sys
import numpy as np
import pymupdf

pdf, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
doc = pymupdf.open(pdf)
hexc = lambda c: '#%02x%02x%02x' % tuple(round(255 * v) for v in c)


def rdp(pts, eps):
    pts = np.asarray(pts)
    if len(pts) < 3:
        return pts
    a, b = pts[0], pts[-1]
    ab = b - a
    n = np.hypot(*ab)
    r = pts - a
    d = np.abs(ab[0] * r[:, 1] - ab[1] * r[:, 0]) / n if n > 0 else np.hypot(r[:, 0], r[:, 1])
    i = int(np.argmax(d))
    if d[i] <= eps:
        return np.array([a, b])
    return np.vstack([rdp(pts[: i + 1], eps)[:-1], rdp(pts[i:], eps)])


def polylines(g):
    """Line items of a drawing joined into polylines."""
    runs, cur = [], []
    for it in g['items']:
        if it[0] != 'l':
            continue
        p, q = it[1], it[2]
        if cur and abs(cur[-1][0] - p.x) < 1e-3 and abs(cur[-1][1] - p.y) < 1e-3:
            cur.append((q.x, q.y))
        else:
            if len(cur) > 1:
                runs.append(cur)
            cur = [(p.x, p.y), (q.x, q.y)]
    if len(cur) > 1:
        runs.append(cur)
    return runs


def panels(page, is_curve):
    """Coloured curves grouped by panel; a panel's box is the union of its curves (they reach 0 and 1)."""
    groups = {}
    for g in page.get_drawings():
        c = g.get('color')
        if g['type'] == 's' and c and is_curve(g):
            groups.setdefault((round(g['rect'].x0), round(g['rect'].y1)), []).append(g)
    res = []
    for _, gs in sorted(groups.items()):
        box = gs[0]['rect']
        for g in gs[1:]:
            box = box | g['rect']
        curves = []
        for g in gs:
            for run in polylines(g):
                pts = [((x - box.x0) / box.width, (box.y1 - y) / box.height) for x, y in run]
                curves.append({'c': hexc(g['color']), 'p': [[round(x, 4), round(y, 4)] for x, y in rdp(pts, 0.0015)]})
        res.append({'box': box, 'curves': curves})
    return res


# Fig. 2 (page 9): three panels; nodes are the filled circles on the x-axis
p9 = doc[8]
f2 = panels(p9, lambda g: len(g['items']) > 50)
assert len(f2) == 3, len(f2)
for pan in f2:
    b = pan['box']
    xs = sorted(((g['rect'].x0 + g['rect'].x1) / 2 - b.x0) / b.width
                for g in p9.get_drawings() if g['type'] == 'f' and b.x0 - 1 < g['rect'].x0 < b.x1 and abs(g['rect'].y0 - b.y1) < 3)
    pan['nodes'] = [round(x, 4) for x in xs]
assert [len(p['nodes']) for p in f2] == [4, 3, 2], [p['nodes'] for p in f2]
# Left panel: two-point Gauss rule on each half
g = 0.25 / np.sqrt(3)
assert np.allclose(f2[0]['nodes'], [0.25 - g, 0.25 + g, 0.75 - g, 0.75 + g], atol=3e-3), f2[0]['nodes']

# Fig. 3 (page 13): four panels; nodes and weights from Table 1
p13 = doc[12]
f3 = panels(p13, lambda g: len(set(round(v, 3) for v in g['color'])) > 1)
f3.sort(key=lambda p: (round(p['box'].y0), p['box'].x0))
assert len(f3) == 4, len(f3)
nums = [float(v) for v in re.findall(r'\b0\.\d{12,}\b', p13.get_text())]
assert len(nums) == 36, len(nums)
k = 0
for pan, m in zip(f3, (4, 4, 5, 5)):
    pan['nodes'] = [[nums[k + i], nums[k + m + i]] for i in range(m)]
    k += 2 * m
    b = pan['box']
    tri = sorted((((g['rect'].x0 + g['rect'].x1) / 2 - b.x0) / b.width, (b.y1 - (g['rect'].y0 + g['rect'].y1) / 2) / b.height)
                 for g in p13.get_drawings() if g['type'] == 'f' and g.get('fill') == (0.0, 0.0, 1.0) and b.contains(g['rect']))
    pan['agrees'] = len(tri) == m and np.allclose(tri, pan['nodes'], atol=0.015)
    if not pan['agrees']:
        print('Fig. 3 panel', 'abcd'[f3.index(pan)], 'does not match Table 1; left out.', 'figure:', np.round(tri, 3).tolist())

data = {
    'fig2': [{'curves': p['curves'], 'nodes': p['nodes']} for p in f2],
    'fig3': [{'panel': 'abcd'[i], 'curves': p['curves'], 'nodes': p['nodes']} for i, p in enumerate(f3) if p['agrees']],
}
with open(os.path.join(out, 'figures.json'), 'w') as f:
    json.dump(data, f, separators=(',', ':'))
print('fig2 curves', [len(p['curves']) for p in f2], 'points', sum(len(c['p']) for p in f2 for c in p['curves']))
print('fig3 curves', [len(p['curves']) for p in f3], 'points', sum(len(c['p']) for p in f3 for c in p['curves']))
print('nodes', [p['nodes'] for p in f2])
