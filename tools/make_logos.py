# Generates ORIGINAL placeholder logo artwork (SVG). Replace any file with your own artwork
# by keeping the same filename, or point the config's `logo` field at a new file.
import os
FONT = "Impact, 'Haettenschweiler', 'Arial Narrow Bold', 'Arial Black', sans-serif"
import re
def fit(svg):
    # Force Impact-style text to a fixed width so fallback fonts never overflow.
    def rep(m):
        attrs, txt = m.group(1), m.group(2)
        if 'Impact' not in attrs or 'textLength' in attrs: return m.group(0)
        size = float(re.search(r'font-size="([\d.]+)"', attrs).group(1))
        ls = re.search(r'letter-spacing="([\d.]+)"', attrs)
        width = len(txt) * size * 0.46 + (len(txt) - 1) * (float(ls.group(1)) if ls else 0)
        return '<text%s font-weight="bold" textLength="%.0f" lengthAdjust="spacingAndGlyphs">%s</text>' % (attrs, width, txt)
    return re.sub(r'<text([^>]*)>([^<]*)</text>', rep, svg)
def w(path, s):
    s = fit(s)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w').write(s)

# ---------- show logos (312x206) ----------
w('assets/logos/big-brother.svg', f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 312 206">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe082"/><stop offset="1" stop-color="#c8901a"/></linearGradient>
<radialGradient id="iris" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#9fe6ff"/><stop offset=".55" stop-color="#2a7fb8"/><stop offset="1" stop-color="#0b2a44"/></radialGradient></defs>
<path d="M206 70 L256 30 L306 70 L306 150 L206 150 Z" fill="none" stroke="url(#g)" stroke-width="7" stroke-linejoin="round"/>
<ellipse cx="256" cy="100" rx="34" ry="20" fill="#f4f4f4" stroke="#222" stroke-width="3"/>
<circle cx="256" cy="100" r="15" fill="url(#iris)"/><circle cx="256" cy="100" r="6" fill="#050b12"/><circle cx="261" cy="95" r="3" fill="#fff"/>
<text x="196" y="92" text-anchor="end" font-family="{FONT}" font-size="58" fill="url(#g)" stroke="#5a3a00" stroke-width="1">BIG</text>
<rect x="8" y="100" width="190" height="5" fill="url(#g)"/>
<text x="196" y="158" text-anchor="end" font-family="{FONT}" font-size="62" fill="url(#g)" stroke="#5a3a00" stroke-width="1">BROTHER</text>
</svg>''')

w('assets/logos/the-challenge.svg', f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 312 206">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a0d02"/><stop offset=".5" stop-color="#a6370a"/><stop offset="1" stop-color="#2a0801"/></linearGradient>
<linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffd2a6"/></linearGradient></defs>
<rect width="312" height="206" fill="url(#bg)"/>
<path d="M0 150 Q60 110 120 140 T240 120 T312 130 L312 206 L0 206Z" fill="#ff7a1a" opacity=".25"/>
<path d="M0 60 Q80 90 160 55 T312 70 L312 0 L0 0Z" fill="#000" opacity=".25"/>
<rect x="14" y="72" width="284" height="6" fill="#f2e6d8"/><rect x="14" y="128" width="284" height="6" fill="#f2e6d8"/>
<text x="156" y="123" text-anchor="middle" font-family="{FONT}" font-size="46" fill="url(#t)" stroke="#2b0a00" stroke-width="1.5">THE CHALLENGE</text>
<path d="M150 160 l14 -12 l-4 10 l12 -2 l-16 16 l4 -10 z" fill="#ffd36b"/>
</svg>''')

w('assets/logos/love-island.svg', f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 312 206">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4f8b"/><stop offset=".6" stop-color="#ff9a5a"/><stop offset="1" stop-color="#ffd27a"/></linearGradient></defs>
<rect width="312" height="206" fill="url(#sky)"/>
<circle cx="156" cy="150" r="46" fill="#fff3c4" opacity=".85"/>
<rect y="150" width="312" height="56" fill="#1d7f9e"/><path d="M0 162 h312 M0 176 h312 M0 190 h312" stroke="#7fd3e6" stroke-width="2" opacity=".6"/>
<path d="M40 150 q4 -50 -6 -80" stroke="#2b1a12" stroke-width="5" fill="none"/>
<path d="M34 70 q-26 -4 -36 14 M34 70 q20 -18 40 -6 M34 70 q-8 -24 -28 -26 M34 70 q14 -2 26 22" stroke="#1f5a2a" stroke-width="7" fill="none" stroke-linecap="round"/>
<text x="168" y="70" text-anchor="middle" font-family="'Brush Script MT', 'Segoe Script', cursive" font-size="54" fill="#fff" stroke="#b0124f" stroke-width="1.5">Love</text>
<text x="168" y="118" text-anchor="middle" font-family="{FONT}" font-size="44" fill="#fff" stroke="#b0124f" stroke-width="1.5" letter-spacing="3">ISLAND</text>
<path d="M262 40 c-8 -12 -26 -4 -18 10 l18 18 l18 -18 c8 -14 -10 -22 -18 -10z" fill="#ff1f5a" stroke="#fff" stroke-width="2"/>
</svg>''')

dots = []
import math
for ring, (r, n, sz) in enumerate([(28, 8, 5), (50, 14, 7), (74, 20, 8.5)]):
    for i in range(n):
        a = 2 * math.pi * i / n + ring * 0.2
        dots.append(f'<rect x="{156 + r*math.cos(a) - sz:.1f}" y="{96 + r*math.sin(a) - sz*0.75:.1f}" width="{sz*2}" height="{sz*1.5}" rx="{sz*0.5}" fill="#2de0c4" opacity="{0.95 - ring*0.2:.2f}"/>')
w('assets/logos/the-circle.svg', f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 312 206">
<rect width="312" height="206" fill="#0d1116"/>
{''.join(dots)}
<circle cx="156" cy="96" r="16" fill="none" stroke="#fff" stroke-width="4"/>
<text x="156" y="192" text-anchor="middle" font-family="{FONT}" font-size="26" fill="#ffffff" letter-spacing="6">THE CIRCLE</text>
</svg>''')

w('assets/logos/coming-soon.svg', f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 312 206">
<rect width="312" height="206" fill="#2c2c2c"/><rect x="6" y="6" width="300" height="194" fill="none" stroke="#666" stroke-dasharray="8 6"/>
<text x="156" y="112" text-anchor="middle" font-family="{FONT}" font-size="34" fill="#9a9a9a" letter-spacing="2">COMING SOON</text></svg>''')

# ---------- season logos (300x150) ----------
def era(n):
    if n == 1: return 'pill'
    if n in (7, 22): return 'allstar'
    if n <= 9: return 'gold'
    if n <= 15: return 'tiles'
    return 'steel'
TILE = {10: ['#1e56c9', '#2a6ae0'], 11: ['#4b1d8f', '#6a2fc0'], 12: ['#3b2fb0', '#6b34c4'],
        13: ['#b3441a', '#e0702a'], 14: ['#4a2499', '#6b3ac8'], 15: ['#1d4fc4', '#3a78e8']}
def season_svg(n):
    e = era(n)
    num = str(n)
    if e == 'pill':
        return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 150">
<defs><linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f7fe8"/><stop offset="1" stop-color="#16328f"/></linearGradient></defs>
<ellipse cx="150" cy="75" rx="144" ry="56" fill="url(#p)" stroke="#c9d8ff" stroke-width="3"/>
<text x="128" y="92" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="bold" font-size="46" fill="#fff">Big Brother</text>
<circle cx="262" cy="75" r="22" fill="#fff"/><text x="262" y="87" text-anchor="middle" font-family="{FONT}" font-size="34" fill="#16328f">{num}</text></svg>'''
    if e in ('gold', 'allstar'):
        top, bot, txt = ('#fff3b0', '#c98d12', '#f6d36a') if e == 'gold' else ('#fff8d8', '#d4a21c', '#ffe9a0')
        if n == 8: top, bot = '#ffffff', '#a9a9a9'
        if n == 9: top, bot = '#ffe39a', '#c47d12'
        if e == 'allstar' and n == 22: top, bot = '#d9ecff', '#3f7fd0'
        badge = (f'<polygon points="240,52 246,68 263,68 249,78 254,95 240,85 226,95 231,78 217,68 234,68" fill="{top}" stroke="#4a3300" stroke-width="1.5"/>'
                 if e == 'allstar' else
                 (f'<path d="M240 58 c-8 -12 -24 -4 -16 10 l16 16 l16 -16 c8 -14 -8 -22 -16 -10z" fill="#c4152e" stroke="#ffd" stroke-width="2"/>' if n == 9 else
                  f'<text x="240" y="98" text-anchor="middle" font-family="{FONT}" font-size="42" fill="{top}" stroke="#3a2600" stroke-width="1">{num}</text>'))
        sub = (f'<text x="105" y="135" text-anchor="middle" font-family="{FONT}" font-size="20" fill="{top}" letter-spacing="3">ALL-STARS {num}</text>' if e == 'allstar' else '')
        return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 150">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"/><stop offset="1" stop-color="{bot}"/></linearGradient></defs>
<path d="M200 50 L240 18 L280 50 L280 112 L200 112 Z" fill="none" stroke="url(#g)" stroke-width="5" stroke-linejoin="round"/>
{badge}
<text x="190" y="58" text-anchor="end" font-family="{FONT}" font-size="44" fill="url(#g)" stroke="#3a2600" stroke-width=".8">BIG</text>
<rect x="18" y="64" width="174" height="4" fill="url(#g)"/>
<text x="190" y="114" text-anchor="end" font-family="{FONT}" font-size="48" fill="url(#g)" stroke="#3a2600" stroke-width=".8">BROTHER</text>{sub}</svg>'''
    if e == 'tiles':
        a, b = TILE[n]
        tiles = ''.join(f'<rect x="{12 + i*46}" y="{22 + (i%2)*4}" width="42" height="40" rx="5" fill="{a if i%2 else b}" stroke="#0a0a2a" stroke-width="1.5" transform="rotate(-6 150 75)"/>' for i in range(4))
        return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 150">
{tiles}
<rect x="10" y="70" width="190" height="54" rx="6" fill="{a}" stroke="#0a0a2a" stroke-width="2" transform="rotate(-3 105 97)"/>
<text x="178" y="62" text-anchor="end" font-family="{FONT}" font-size="40" fill="#ffd34d" stroke="#2a1a00" stroke-width="1">BIG</text>
<text x="190" y="118" text-anchor="end" font-family="{FONT}" font-size="46" fill="#ffd34d" stroke="#2a1a00" stroke-width="1">BROTHER</text>
<path d="M214 58 L250 30 L286 58 L286 118 L214 118 Z" fill="none" stroke="#ffd34d" stroke-width="5" stroke-linejoin="round"/>
<text x="250" y="106" text-anchor="middle" font-family="{FONT}" font-size="42" fill="#fff" stroke="#2a1a00" stroke-width="1">{num}</text></svg>'''
    # steel
    shade = {16: '#2d5fa8', 17: '#2f66b5', 18: '#2a58a0', 19: '#3a5fa0', 20: '#2b6cb0', 21: '#2f63ad', 23: '#1f7a74'}.get(n, '#2f63ad')
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 150">
<defs><linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#cfd6df"/><stop offset="1" stop-color="#8e99a6"/></linearGradient>
<linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{shade}"/><stop offset="1" stop-color="#0f2342"/></linearGradient></defs>
<path d="M90 40 L150 8 L210 40 Z" fill="url(#b)" stroke="#0b1a33" stroke-width="2"/>
<rect x="14" y="76" width="272" height="56" rx="4" fill="url(#b)" stroke="#0b1a33" stroke-width="2" transform="skewX(-8)"/>
<text x="150" y="72" text-anchor="middle" font-family="{FONT}" font-size="40" fill="url(#m)" stroke="#0b1a33" stroke-width="1.2">BIG BROTHER</text>
<text x="150" y="126" text-anchor="middle" font-family="{FONT}" font-size="50" fill="url(#m)" stroke="#0b1a33" stroke-width="1.2">{num}</text></svg>'''
for n in range(1, 24):
    w(f'assets/big-brother/seasons/bb{n}.svg', season_svg(n))

# generic placeholder season tiles for the other shows
for show, color, label in [('the-challenge', '#a6370a', 'CHALLENGE'), ('love-island', '#e0457b', 'LOVE ISLAND'), ('the-circle', '#1aa894', 'THE CIRCLE')]:
    for n in range(1, 5):
        w(f'assets/{show}/seasons/s{n}.svg', f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 150">
<rect x="4" y="14" width="292" height="122" rx="8" fill="#1d1d1d" stroke="{color}" stroke-width="4"/>
<text x="150" y="70" text-anchor="middle" font-family="{FONT}" font-size="30" fill="{color}" letter-spacing="2">{label}</text>
<text x="150" y="118" text-anchor="middle" font-family="{FONT}" font-size="40" fill="#eee">SEASON {n}</text></svg>''')

# ---------- small nav icons (generic, original) ----------
w('assets/icons/blog.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#e9e3d6"/><path d="M7 17l1-4 7-7 3 3-7 7z" fill="#5a4a3a"/><path d="M7 17l4-1-3-3z" fill="#c9a76a"/></svg>')
w('assets/icons/discord.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#fff"/><path d="M5 8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-6l-4 3v-3H7a2 2 0 0 1-2-2z" fill="#6b78e8"/><circle cx="9.5" cy="11" r="1.3" fill="#fff"/><circle cx="14.5" cy="11" r="1.3" fill="#fff"/></svg>')
w('assets/icons/subreddit.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#fff"/><circle cx="12" cy="12" r="8.5" fill="#ff6a2b"/><text x="12" y="16" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="10" fill="#fff">r/</text></svg>')
print('logos ok')
