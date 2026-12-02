"""Tchebycheffian B-splines (TB-splines) on uniform open knot vectors, maximal smoothness.

Spaces of the form (14) in Raval-Manni-Speleers (CMAME 2023):
    T_p = < 1, x, ..., x^q, e^{a_1 x}, ..., e^{a_l x}, cos(b_1 x), sin(b_1 x), ... >,  q = p - l - 2k.
Each TB-spline is found as the one-dimensional null space of its local smoothness conditions
(computed in 60-digit arithmetic, because e^{alpha h} reaches 1e22 for the paper's shape parameters),
then the basis is scaled to a partition of unity.
"""
import mpmath as mp
import numpy as np

mp.mp.dps = 60


class Space:
    def __init__(self, p, alphas=(), betas=()):
        self.p, self.alphas, self.betas = p, [mp.mpf(a) for a in alphas], [mp.mpf(b) for b in betas]
        self.q = p - len(self.alphas) - 2 * len(self.betas)
        assert self.q >= 0, 'the space must contain constants'

    def local(self, tau, d, h):
        """d-th tau-derivative of the local basis on an element of length h, tau in [0, 1]."""
        tau, out = mp.mpf(tau), []
        for k in range(self.q + 1):
            out.append(mp.factorial(k) / mp.factorial(k - d) * tau ** (k - d) if d <= k else mp.mpf(0))
        for a in self.alphas:                       # e^{a h (tau - 1)}: at most 1 on the element
            out.append((a * h) ** d * mp.exp(a * h * (tau - 1)))
        for b in self.betas:                        # cos/sin(b h tau), shifted by d*pi/2 per derivative
            out.append((b * h) ** d * mp.cos(b * h * tau + d * mp.pi / 2))
            out.append((b * h) ** d * mp.sin(b * h * tau + d * mp.pi / 2))
        return out


class TBasis:
    """n = m + p TB-splines on [0, 1] with m uniform elements and C^{p-1} smoothness."""

    def __init__(self, space, m):
        self.S, self.m, self.p = space, m, space.p
        p, h = self.p, mp.mpf(1) / m
        self.h = h
        knots = [0] * (p + 1) + list(range(1, m)) + [m] * (p + 1)   # in element units
        self.n = m + p
        L0 = [space.local(0, d, h) for d in range(p + 1)]           # derivatives at tau = 0
        L1 = [space.local(1, d, h) for d in range(p + 1)]           # derivatives at tau = 1
        self.coef = []                                              # per function: {element: [p+1 coefs]}
        for k in range(self.n):
            loc = knots[k:k + p + 2]
            a, b = loc[0], loc[-1]
            els = list(range(a, b))
            ne, rows = len(els), []
            def row(): return [mp.mpf(0)] * ((p + 1) * ne)
            mu_a, mu_b = loc.count(a), loc.count(b)
            for d in range(p + 1 - mu_a):                           # zero join at the left end
                r = row(); r[0:p + 1] = L0[d]; rows.append(r)
            for d in range(p + 1 - mu_b):                           # zero join at the right end
                r = row(); r[(ne - 1) * (p + 1):] = L1[d]; rows.append(r)
            for e in range(ne - 1):                                 # C^{p-1} at interior breakpoints
                for d in range(p):
                    r = row()
                    r[e * (p + 1):(e + 1) * (p + 1)] = L1[d]
                    r[(e + 1) * (p + 1):(e + 2) * (p + 1)] = [-v for v in L0[d]]
                    rows.append(r)
            A = mp.matrix(rows)
            U, Sv, V = mp.svd_r(A, full_matrices=True)
            v = V[V.rows - 1, :]                                    # null vector (smallest singular value)
            self.coef.append({els[i]: [v[i * (p + 1) + j] for j in range(p + 1)] for i in range(ne)})
        # partition of unity: sum_k c_k N_k = 1, and 1 is the first local basis function on every element
        rows, rhs = [], []
        for e in range(m):
            for j in range(p + 1):
                rows.append([self.coef[k][e][j] if e in self.coef[k] else mp.mpf(0) for k in range(self.n)])
                rhs.append(mp.mpf(1) if j == 0 else mp.mpf(0))
        c, res = mp.qr_solve(mp.matrix(rows), mp.matrix(rhs))
        self.pu_residual = float(res)
        for k in range(self.n):
            for e in self.coef[k]:
                self.coef[k][e] = [c[k] * v for v in self.coef[k][e]]

    def eval(self, t, d=0):
        """Values (d=0) or first derivatives (d=1) of all n functions at the points t: array (len(t), n)."""
        t = np.asarray(t, dtype=float)
        out = np.zeros((t.size, self.n))
        for i, ti in enumerate(t):
            e = min(int(ti * self.m), self.m - 1)
            tau = mp.mpf(ti) * self.m - e
            phi = self.S.local(tau, d, self.h)
            scale = (1 / self.h) ** d
            for k in range(self.n):
                ce = self.coef[k].get(e)
                if ce is not None:
                    out[i, k] = float(scale * mp.fsum(cj * pj for cj, pj in zip(ce, phi)))
        return out
