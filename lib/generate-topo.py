"""Generate a seamless, tileable topographic contour SVG.

Height field = sum of periodic sine waves with integer frequencies, so the
tile wraps perfectly. Contours are extracted with marching squares, joined
into polylines, simplified, and written as SVG paths. Every 5th contour is an
"index contour" (thicker), as on real survey maps.
"""
import math, random, sys

random.seed(int(sys.argv[2]) if len(sys.argv) > 2 else 7)
OUT = sys.argv[1]
N = 200            # grid resolution
S = 800            # tile size in SVG units
LEVELS = 44

hills = []
for _ in range(34):
    hills.append((random.random(), random.random(), random.uniform(0.06, 0.2), random.choice([1, 1, 1, -0.7]) * random.uniform(0.5, 1.0)))
ripples = [(random.randint(-6, 6), random.randint(-6, 6), random.uniform(0, 6.3)) for _ in range(8)]

def h(x, y):  # x,y in [0,1), periodic
    v = 0.0
    for cx, cy, sg, a in hills:
        dx = (x - cx + 0.5) % 1 - 0.5
        dy = (y - cy + 0.5) % 1 - 0.5
        v += a * math.exp(-(dx * dx + dy * dy) / (2 * sg * sg))
    for nx, ny, ph in ripples:  # gentle irregularity so rings aren't perfect circles
        v += 0.035 * math.sin(2 * math.pi * (nx * x + ny * y) + ph)
    return v

# sample with one extra row/col (wraps) so edges match
grid = [[h(i / N, j / N) for i in range(N + 1)] for j in range(N + 1)]
lo = min(min(r) for r in grid); hi = max(max(r) for r in grid)
flat = sorted(v for r in grid[:-1] for v in r[:-1])
# mix of equal-area (quantile) and equal-height spacing: even density, natural look
levels = [0.3 * flat[int(len(flat) * (k + 0.5) / LEVELS)] + 0.7 * (lo + (hi - lo) * (k + 0.5) / LEVELS) for k in range(LEVELS)]

def interp(p1, p2, v1, v2, t):
    r = (t - v1) / (v2 - v1) if v2 != v1 else 0.5
    return (p1[0] + (p2[0] - p1[0]) * r, p1[1] + (p2[1] - p1[1]) * r)

def contour(t):
    segs = []
    for j in range(N):
        for i in range(N):
            a, b, c, d = grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]
            idx = (a > t) | ((b > t) << 1) | ((c > t) << 2) | ((d > t) << 3)
            if idx in (0, 15):
                continue
            P = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
            V = [a, b, c, d]
            e = {0: interp(P[0], P[1], a, b, t), 1: interp(P[1], P[2], b, c, t),
                 2: interp(P[2], P[3], c, d, t), 3: interp(P[3], P[0], d, a, t)}
            table = {1: [(3, 0)], 2: [(0, 1)], 3: [(3, 1)], 4: [(1, 2)], 5: [(3, 0), (1, 2)],
                     6: [(0, 2)], 7: [(3, 2)], 8: [(2, 3)], 9: [(0, 2)], 10: [(0, 1), (2, 3)],
                     11: [(1, 2)], 12: [(1, 3)], 13: [(0, 1)], 14: [(3, 0)]}
            for e1, e2 in table[idx]:
                segs.append((e[e1], e[e2]))
    return segs

def key(p):
    return (round(p[0], 4), round(p[1], 4))

def join(segs):
    adj = {}
    for s in segs:
        for a, b in (s, s[::-1]):
            adj.setdefault(key(a), []).append((key(b), b))
    used = set()
    lines = []
    for s in segs:
        k = (key(s[0]), key(s[1]))
        if k in used or k[::-1] in used:
            continue
        used.add(k)
        line = [s[0], s[1]]
        for direction in (0, 1):
            while True:
                end = key(line[-1])
                nxt = None
                for kb, b in adj.get(end, []):
                    pair = (end, kb)
                    if pair not in used and pair[::-1] not in used:
                        nxt = (pair, b); break
                if not nxt:
                    break
                used.add(nxt[0]); line.append(nxt[1])
            line.reverse()
        lines.append(line)
    return lines

def simplify(pts, eps=0.18):
    if len(pts) < 3:
        return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dmax, idx = 0, 0
    L = math.hypot(x2 - x1, y2 - y1) or 1e-9
    for i in range(1, len(pts) - 1):
        x0, y0 = pts[i]
        d = abs((y2 - y1) * x0 - (x2 - x1) * y0 + x2 * y1 - y2 * x1) / L
        if d > dmax:
            dmax, idx = d, i
    if dmax > eps:
        return simplify(pts[: idx + 1], eps)[:-1] + simplify(pts[idx:], eps)
    return [pts[0], pts[-1]]

def path(line):
    sc = S / N
    pts = [(x * sc, y * sc) for x, y in simplify(line)]
    if len(pts) < 2 or sum(math.hypot(b[0]-a[0], b[1]-a[1]) for a, b in zip(pts, pts[1:])) < 14:
        return ""
    out = f"M{pts[0][0]:.1f} {pts[0][1]:.1f}"
    px, py = pts[0]
    for x, y in pts[1:]:
        out += f"l{x - px:.1f} {y - py:.1f}" if False else f"L{x:.1f} {y:.1f}"
    return out

thin, thick = [], []
for k, t in enumerate(levels):
    d = "".join(path(l) for l in join(contour(t)))
    (thick if k % 5 == 2 else thin).append(d)

svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{S}" height="{S}" viewBox="0 0 {S} {S}">'
       f'<g fill="none" stroke="#000" stroke-linejoin="round" stroke-linecap="round">'
       f'<path stroke-width="1" d="{"".join(thin)}"/>'
       f'<path stroke-width="2.2" d="{"".join(thick)}"/></g></svg>')
open(OUT, "w").write(svg)
print(OUT, len(svg) // 1024, "KB")
