"""
Generates the hand-drawn brush wordmark in public/wordmark.svg.

Each letter is one or more strokes. A stroke is a centreline of
(x, y, width) control points; the script smooths it with Catmull-Rom,
then walks the normals to build a filled outline. Width tapering is what
produces the brush look: thick on downstrokes, near zero where the brush
lifts.

Run:  python3 tools/wordmark.py
"""
import math

VIEW_W, VIEW_H = 1240, 420
SAMPLES = 30  # per segment


def catmull(p0, p1, p2, p3, t):
    t2, t3 = t * t, t * t * t
    return (
        0.5 * ((2 * p1) + (-p0 + p2) * t
               + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2
               + (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
    )


def resample(points):
    """Centreline control points -> dense list of (x, y, w)."""
    pts = [points[0]] + list(points) + [points[-1]]
    out = []
    for i in range(len(pts) - 3):
        p0, p1, p2, p3 = pts[i], pts[i + 1], pts[i + 2], pts[i + 3]
        for s in range(SAMPLES):
            t = s / SAMPLES
            out.append((
                catmull(p0[0], p1[0], p2[0], p3[0], t),
                catmull(p0[1], p1[1], p2[1], p3[1], t),
                catmull(p0[2], p1[2], p2[2], p3[2], t),
            ))
    out.append(tuple(points[-1]))
    return out


def outline(points):
    """Dense centreline -> closed path 'd' walking one side then the other."""
    dense = resample(points)
    left, right = [], []
    for i, (x, y, w) in enumerate(dense):
        j = min(i + 1, len(dense) - 1)
        k = max(i - 1, 0)
        dx, dy = dense[j][0] - dense[k][0], dense[j][1] - dense[k][1]
        length = math.hypot(dx, dy) or 1.0
        nx, ny = -dy / length, dx / length
        half = w / 2
        left.append((x + nx * half, y + ny * half))
        right.append((x - nx * half, y - ny * half))

    pts = left + right[::-1]
    d = f"M {pts[0][0]:.1f},{pts[0][1]:.1f}"
    for x, y in pts[1:]:
        d += f" L {x:.1f},{y:.1f}"
    return d + " Z"


def blob(cx, cy, r):
    return (f"M {cx - r:.1f},{cy:.1f} a {r:.1f},{r:.1f} 0 1,0 {2 * r:.1f},0 "
            f"a {r:.1f},{r:.1f} 0 1,0 {-2 * r:.1f},0 Z")


# ---- letterforms -------------------------------------------------------
# (x, y, width). Baseline 270, x-height top 160, ascender 60, descender 370.

STROKES = [
    # p -------------------------------------------------------------
    [(96, 150, 3), (112, 186, 22), (108, 246, 26), (92, 318, 16), (74, 372, 2)],
    [(110, 172, 5), (150, 150, 20), (184, 176, 23), (172, 220, 18), (122, 236, 6)],
    # h -------------------------------------------------------------
    [(226, 62, 3), (244, 122, 17), (240, 200, 25), (230, 268, 14), (226, 282, 4)],
    [(236, 198, 5), (266, 166, 19), (298, 186, 22), (300, 240, 21), (296, 280, 6)],
    # i -------------------------------------------------------------
    [(344, 176, 4), (356, 214, 24), (350, 266, 20), (354, 282, 4)],
    # e -------------------------------------------------------------
    [(398, 232, 5), (424, 214, 15), (438, 190, 13), (418, 174, 9),
     (396, 192, 15), (390, 234, 23), (412, 262, 20), (452, 250, 4)],
    # t -------------------------------------------------------------
    [(512, 86, 3), (528, 156, 19), (520, 232, 24), (528, 272, 15), (552, 276, 3)],
    [(486, 172, 4), (560, 162, 9), (566, 161, 2)],
    # t -------------------------------------------------------------
    [(664, 86, 3), (680, 156, 19), (672, 232, 24), (680, 272, 15), (704, 276, 3)],
    [(638, 172, 4), (712, 162, 9), (718, 161, 2)],
    # r -------------------------------------------------------------
    [(748, 176, 4), (762, 218, 24), (756, 270, 19), (760, 284, 4)],
    [(758, 202, 5), (788, 172, 17), (820, 182, 11), (830, 190, 3)],
    # a -------------------------------------------------------------
    [(906, 186, 4), (876, 172, 14), (854, 202, 20), (864, 244, 19),
     (900, 250, 13), (910, 216, 9)],
    [(910, 178, 4), (918, 226, 23), (914, 272, 18), (920, 286, 4)],
    # n -------------------------------------------------------------
    [(966, 176, 4), (978, 220, 24), (972, 272, 19), (976, 286, 4)],
    [(974, 202, 5), (1004, 170, 18), (1038, 190, 21), (1038, 248, 20),
     (1034, 284, 5)],
]

# The i dot, and the full stop that closes the mark.
DOTS = [blob(352, 132, 9), blob(1086, 276, 11)]

# Where cream gives way to red, as a fraction across the mark.
BLEED_START, BLEED_END = 0.30, 0.58


def main():
    paths = "\n".join(
        f'    <path d="{outline(s)}"/>' for s in STROKES
    ) + "\n" + "\n".join(f'    <path d="{d}"/>' for d in DOTS)

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {VIEW_W} {VIEW_H}" fill="none">
  <defs>
    <!-- userSpaceOnUse so the bleed runs across the whole mark; the
         default objectBoundingBox would restart it inside every letter. -->
    <linearGradient id="brush" gradientUnits="userSpaceOnUse"
                    x1="70" y1="40" x2="1110" y2="320">
      <stop offset="0" stop-color="#F2EDE4"/>
      <stop offset="{BLEED_START}" stop-color="#F2EDE4"/>
      <stop offset="{BLEED_END}" stop-color="#D92B1E"/>
      <stop offset="1" stop-color="#B51F15"/>
    </linearGradient>
  </defs>
  <g fill="url(#brush)">
{paths}
  </g>
</svg>
'''
    out = "public/wordmark.svg"
    open(out, "w").write(svg)
    print(f"wrote {out} ({len(svg)} bytes, {len(STROKES)} strokes)")


if __name__ == "__main__":
    main()
