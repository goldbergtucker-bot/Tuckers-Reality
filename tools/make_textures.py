# Generates tileable linen-style background textures (original, procedurally made).
import numpy as np, sys
from PIL import Image
def linen(base, seed, out, size=256):
    rng = np.random.default_rng(seed)
    n = rng.normal(0, 1, (size, size))
    # vertical fibres: smooth strongly along y (wrap-around keeps it tileable)
    v = n.copy()
    for k in range(1, 18):
        v += np.roll(n, k, axis=0) + np.roll(n, -k, axis=0)
    v /= 35
    # faint horizontal weave
    h = rng.normal(0, 1, (size, size))
    hh = h.copy()
    for k in range(1, 4):
        hh += np.roll(h, k, axis=1) + np.roll(h, -k, axis=1)
    hh /= 7
    fine = rng.normal(0, 1, (size, size))
    tex = v * 7.5 + hh * 2.2 + fine * 2.0
    img = np.zeros((size, size, 3))
    for c in range(3):
        img[..., c] = base[c] + tex
    Image.fromarray(np.clip(img, 0, 255).astype('uint8')).save(out, optimize=True)
linen((90, 81, 78), 1, 'assets/backgrounds/linen-brown.png')
linen((58, 52, 50), 2, 'assets/backgrounds/linen-dark.png')
linen((74, 80, 86), 3, 'assets/backgrounds/linen-slate.png')
linen((96, 86, 70), 4, 'assets/backgrounds/linen-tan.png')
print('ok')
