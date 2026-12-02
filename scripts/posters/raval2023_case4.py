"""Poster assets for raval2023tchebycheffian (Raval, Manni, Speleers, CMAME 403, 2023).

Recomputes the paper's case study 4: advection-diffusion with tangential flow on a quarter annulus
(r = 1, R = 2), Peclet a = 100, f = 1, u = 0 on the boundary, 6 x 6 elements, degree 2 in s and 6 in t.
  * "cos/sin only":     t-space <1, t, t^2, t^3, t^4, cos(pi t/2), sin(pi t/2)>          (paper Fig. 16a)
  * "+ 3 exponentials": t-space <1, t, e^{a1 t}, e^{a2 t}, e^{a3 t}, cos(pi t/2), sin(pi t/2)>,
                        a_i equally spaced in [a pi r/2, a pi R/2] = speed x path length  (paper Fig. 16d)
Check: u ranges over [-0.0103, 0.0244] without exponentials and [0, 0.0238] with three (paper Fig. 16).

Writes into <out>: solution-cos-sin.png, solution-exp3.png (surfaces with the 6 x 6 mesh, coloured with the
paper's colormap, MATLAB's parula, over each solution's own range as in Fig. 16; mirrored left to right so the
flow leaves on the right of the poster) and basis.json (SVG path data of the degree-6 TB-splines along the flow).
Pass --copper for the earlier copper/petrol colouring instead of parula.

Usage (Python 3.11+, packages numpy, mpmath, matplotlib, pillow):
    python scripts/posters/raval2023_case4.py src/assets/posters/raval2023tchebycheffian
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.collections import PolyCollection
from matplotlib.colors import LinearSegmentedColormap
from PIL import Image
from tbspline import Space, TBasis

A, R_IN, R_OUT, M = 100.0, 1.0, 2.0, 6


def gauss(m, npts):
    x, w = np.polynomial.legendre.leggauss(npts)
    return (np.concatenate([(e + (x + 1) / 2) / m for e in range(m)]), np.concatenate([w / (2 * m)] * m))


def t_space(n_exp):
    lo, hi = A * np.pi / 2 * R_IN, A * np.pi / 2 * R_OUT
    alphas = [] if n_exp == 0 else [0.5 * (lo + hi)] if n_exp == 1 else list(np.linspace(lo, hi, n_exp))
    return Space(6, alphas, [np.pi / 2])


def solve(n_exp, s_plot, t_plot):
    """Galerkin solve in parametric coordinates (rho = 1 + s, theta = pi t / 2):
    int (pi/2) rho u_s v_s + 2/(pi rho) u_t v_t + a u_t v = int (pi/2) rho v, a sum of Kronecker products."""
    sq, sw = gauss(M, 12)
    tq, tw = gauss(M, 100)                     # many points: the exponential pieces are very steep
    Bs, Bt = TBasis(Space(2), M), TBasis(t_space(n_exp), M)
    Ns, dNs, Nt, dNt = Bs.eval(sq), Bs.eval(sq, 1), Bt.eval(tq), Bt.eval(tq, 1)
    rho = 1 + sq
    Ks, Ms_inv, Ms = (dNs * (sw * rho)[:, None]).T @ dNs, (Ns * (sw / rho)[:, None]).T @ Ns, (Ns * sw[:, None]).T @ Ns
    Mt, Kt, Ct = (Nt * tw[:, None]).T @ Nt, (dNt * tw[:, None]).T @ dNt, (Nt * tw[:, None]).T @ dNt
    K = np.pi / 2 * np.kron(Ks, Mt) + 2 / np.pi * np.kron(Ms_inv, Kt) + A * np.kron(Ms, Ct)
    F = np.pi / 2 * np.kron(Ns.T @ (sw * rho), Nt.T @ tw)
    n1, n2 = Bs.n, Bt.n
    inner = [i * n2 + j for i in range(1, n1 - 1) for j in range(1, n2 - 1)]
    c = np.zeros(n1 * n2)
    c[inner] = np.linalg.solve(K[np.ix_(inner, inner)], F[inner])
    return Bs.eval(s_plot) @ c.reshape(n1, n2) @ Bt.eval(t_plot).T, Bt


# --- surface, painter's algorithm so the mesh lines are hidden correctly ---------------------------
# MATLAB parula (64 entries), the colormap of the paper's figures
PARULA = LinearSegmentedColormap.from_list('parula', [
    (0.2081, 0.1663, 0.5292), (0.2116, 0.1898, 0.5777), (0.2123, 0.2138, 0.6270), (0.2081, 0.2386, 0.6771),
    (0.1959, 0.2645, 0.7279), (0.1707, 0.2919, 0.7792), (0.1253, 0.3242, 0.8303), (0.0591, 0.3598, 0.8683),
    (0.0117, 0.3875, 0.8820), (0.0060, 0.4086, 0.8828), (0.0165, 0.4266, 0.8786), (0.0329, 0.4430, 0.8720),
    (0.0498, 0.4586, 0.8641), (0.0629, 0.4737, 0.8554), (0.0723, 0.4887, 0.8467), (0.0779, 0.5040, 0.8384),
    (0.0793, 0.5200, 0.8312), (0.0749, 0.5375, 0.8263), (0.0641, 0.5570, 0.8240), (0.0488, 0.5772, 0.8228),
    (0.0343, 0.5966, 0.8199), (0.0265, 0.6137, 0.8135), (0.0239, 0.6287, 0.8038), (0.0231, 0.6418, 0.7913),
    (0.0228, 0.6535, 0.7768), (0.0267, 0.6642, 0.7607), (0.0384, 0.6743, 0.7436), (0.0590, 0.6838, 0.7254),
    (0.0843, 0.6928, 0.7062), (0.1133, 0.7015, 0.6859), (0.1453, 0.7098, 0.6646), (0.1801, 0.7177, 0.6424),
    (0.2178, 0.7250, 0.6193), (0.2586, 0.7317, 0.5954), (0.3022, 0.7376, 0.5712), (0.3482, 0.7424, 0.5473),
    (0.3953, 0.7459, 0.5244), (0.4420, 0.7481, 0.5033), (0.4871, 0.7491, 0.4840), (0.5300, 0.7491, 0.4661),
    (0.5709, 0.7485, 0.4494), (0.6099, 0.7473, 0.4337), (0.6473, 0.7456, 0.4188), (0.6834, 0.7435, 0.4044),
    (0.7184, 0.7411, 0.3905), (0.7525, 0.7384, 0.3768), (0.7858, 0.7356, 0.3633), (0.8185, 0.7327, 0.3498),
    (0.8507, 0.7299, 0.3360), (0.8824, 0.7274, 0.3217), (0.9139, 0.7258, 0.3063), (0.9450, 0.7261, 0.2886),
    (0.9739, 0.7314, 0.2666), (0.9938, 0.7455, 0.2403), (0.9990, 0.7653, 0.2164), (0.9955, 0.7861, 0.1967),
    (0.9880, 0.8066, 0.1794), (0.9789, 0.8271, 0.1633), (0.9697, 0.8481, 0.1475), (0.9626, 0.8705, 0.1309),
    (0.9589, 0.8949, 0.1132), (0.9598, 0.9218, 0.0948), (0.9661, 0.9514, 0.0755), (0.9763, 0.9831, 0.0538)])
NEG = LinearSegmentedColormap.from_list('neg', ['#0b5563', '#7fb8c2', '#e9ecee'])            # --copper: u < 0
POS = LinearSegmentedColormap.from_list('pos', ['#e9ecee', '#e7c4a3', '#c9834d', '#93481a'])  # --copper: u >= 0
UMAX, UMIN, ZSCALE, AZ, EL = 0.0245, -0.0105, 40.0, -105, 28
COPPER = '--copper' in sys.argv


def camera(azim, elev):
    az, el = np.radians(azim), np.radians(elev)
    right = np.array([-np.sin(az), np.cos(az), 0.0])
    view = np.array([np.cos(el) * np.cos(az), np.cos(el) * np.sin(az), np.sin(el)])   # towards the camera
    return right, np.cross(view, right), view


def surface_points(U, s, t):
    S, T = np.meshgrid(s, t, indexing='ij')
    return np.stack([(1 + S) * np.cos(np.pi / 2 * T), (1 + S) * np.sin(np.pi / 2 * T), U * ZSCALE], -1)


def floor_ring():
    th = np.linspace(0, np.pi / 2, 120)
    return np.r_[np.c_[2 * np.cos(th), 2 * np.sin(th), 0 * th], np.c_[np.cos(th[::-1]), np.sin(th[::-1]), 0 * th]]


def extent(U, s, t, pad=0.04):
    right, up, _ = camera(AZ, EL)
    P = np.r_[surface_points(U, s, t).reshape(-1, 3), floor_ring()]
    return (P @ right).min() - pad, (P @ right).max() + pad, (P @ up).min() - pad, (P @ up).max() + pad


def render(U, s, t, path, lims, width_in=3.4):
    right, up, view = camera(AZ, EL)
    P = surface_points(U, s, t)
    X2, Y2, Dp = P @ right, P @ up, P @ view
    light = np.array([-0.35, -0.55, 0.76]); light /= np.linalg.norm(light)
    lo, hi = U.min(), U.max()
    polys, cols, depth = [], [], []
    ni, nj = U.shape
    for i in range(ni - 1):
        for j in range(nj - 1):
            idx = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
            q = np.array([P[a, b] for a, b in idx])
            nrm = np.cross(q[2] - q[0], q[3] - q[1]); nrm /= np.linalg.norm(nrm) + 1e-12
            if nrm @ view < 0: nrm = -nrm
            u = U[i:i + 2, j:j + 2].mean()
            if COPPER:
                rgb = np.asarray(POS(np.clip(u / UMAX, 0, 1)) if u >= 0 else NEG(np.clip(1 - u / UMIN, 0, 1)))[:3]
                rgb = rgb * (0.62 + 0.38 * max(nrm @ light, 0))
            else:
                rgb = np.asarray(PARULA((u - lo) / (hi - lo)))[:3]
            polys.append([(X2[a, b], Y2[a, b]) for a, b in idx])
            cols.append(np.r_[np.clip(rgb, 0, 1), 1.0])
            depth.append(np.mean([Dp[a, b] for a, b in idx]))
    QD = np.array(depth).reshape(ni - 1, nj - 1)
    w = 0.0045

    def ribbon(pa, pb, d):                      # a knot line segment, drawn just after the nearer quad
        v = np.subtract(pb, pa); L = np.hypot(*v) + 1e-12
        e, n = v / L * w * 0.6, np.array([-v[1], v[0]]) / L * w
        a0, b0 = np.subtract(pa, e), np.add(pb, e)
        polys.append([tuple(a0 + n), tuple(b0 + n), tuple(b0 - n), tuple(a0 - n)])
        cols.append(np.array([0.13, 0.11, 0.1, 0.55]) if COPPER else np.array([0.0, 0.0, 0.0, 0.62])); depth.append(d + 1e-7)

    for k in range(M + 1):
        i = int(np.argmin(np.abs(s - k / M)))
        for j in range(nj - 1):
            ribbon((X2[i, j], Y2[i, j]), (X2[i, j + 1], Y2[i, j + 1]), max(QD[ii, j] for ii in (i - 1, i) if 0 <= ii < ni - 1))
        j = int(np.argmin(np.abs(t - k / M)))
        for i in range(ni - 1):
            ribbon((X2[i, j], Y2[i, j]), (X2[i + 1, j], Y2[i + 1, j]), max(QD[i, jj] for jj in (j - 1, j) if 0 <= jj < nj - 1))
    order = np.argsort(depth)
    asp = (lims[1] - lims[0]) / (lims[3] - lims[2])
    fig = plt.figure(figsize=(width_in, width_in / asp), dpi=220)
    ax = fig.add_axes([0, 0, 1, 1]); ax.set_axis_off()
    if COPPER:
        ring = floor_ring()
        ax.fill(ring @ right, ring @ up, color=(0.5, 0.53, 0.56, 0.16), lw=0)   # faint footprint at u = 0
    ax.add_collection(PolyCollection([polys[k] for k in order], facecolors=[cols[k] for k in order],
                                     edgecolors=[cols[k] if cols[k][3] == 1 else (0, 0, 0, 0) for k in order], linewidths=0.25))
    ax.set_xlim(lims[0], lims[1]); ax.set_ylim(lims[2], lims[3]); ax.set_aspect('equal')
    fig.savefig(path, transparent=True); plt.close(fig)


def crop_together(files, margin=6, mirror=True):
    """Crop renders to the union of their content so they keep one scale side by side; mirror left to right."""
    ims = [Image.open(f).convert('RGBA') for f in files]
    boxes = [im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox() for im in ims]
    ub = (min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes))
    for f, im in zip(files, ims):
        c = im.crop(ub)
        out = Image.new('RGBA', (c.width + 2 * margin, c.height + 2 * margin), (0, 0, 0, 0)); out.paste(c, (margin, margin))
        if mirror: out = out.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        out.save(f, optimize=True)


def rdp(p, eps):
    """Ramer-Douglas-Peucker polyline simplification."""
    if len(p) < 3: return p
    a, b = p[0], p[-1]; ab = b - a; L = np.hypot(*ab) + 1e-12
    d = np.abs(ab[0] * (p[:, 1] - a[1]) - ab[1] * (p[:, 0] - a[0])) / L; i = int(np.argmax(d))
    return np.vstack([rdp(p[:i + 1], eps)[:-1], rdp(p[i:], eps)]) if d[i] > eps else np.vstack([a, b])


if __name__ == '__main__':
    out = [a for a in sys.argv[1:] if not a.startswith('--')][0]
    os.makedirs(out, exist_ok=True)
    s = np.linspace(0, 1, 49)
    t = np.unique(np.r_[np.linspace(0, 0.96, 121), 1 - np.geomspace(0.04, 1e-4, 70), 1.0, np.arange(M + 1) / M])
    U0, _ = solve(0, s, t)
    U3, B3 = solve(3, s, t)
    print(f'cos/sin only: u in [{U0.min():+.4f}, {U0.max():.4f}];  + 3 exponentials: u in [{U3.min():+.4f}, {U3.max():.4f}]')
    e0, e3 = extent(U0, s, t), extent(U3, s, t)
    lims = (min(e0[0], e3[0]), max(e0[1], e3[1]), min(e0[2], e3[2]), max(e0[3], e3[3]))
    files = [os.path.join(out, 'solution-cos-sin.png'), os.path.join(out, 'solution-exp3.png')]
    render(U0, s, t, files[0], lims)
    render(U3, s, t, files[1], lims)
    crop_together(files)
    # step 3: the basis along the flow, dense near the exit where the exponential pieces live
    W, H = 290.0, 166.0
    tf = np.unique(np.r_[np.linspace(0, 0.95, 400), 1 - np.geomspace(0.05, 1e-5, 300), 1.0])
    V = B3.eval(tf)
    paths = []
    for k in range(V.shape[1]):
        nz = np.where(V[:, k] > 1e-4)[0]
        lo, hi = max(nz[0] - 1, 0), min(nz[-1] + 1, len(tf) - 1)
        p = rdp(np.c_[tf[lo:hi + 1] * W, H - V[lo:hi + 1, k] * H], 0.08)
        paths.append('M' + ' '.join(f'{x:.1f},{y:.1f}' for x, y in p))
    with open(os.path.join(out, 'basis.json'), 'w') as f:
        json.dump({'width': W, 'height': H, 'knots': M, 'steep': 8, 'paths': paths}, f, separators=(',', ':'))
    print('wrote', ', '.join(os.path.basename(f) for f in files), 'and basis.json to', out)
