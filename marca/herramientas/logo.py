#!/usr/bin/env python3
"""Redibuja el logo AH Coaching de Adrián Herrera como SVG vectorial (texto convertido a trazados)."""
import sys, pathlib
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.varLib.instancer import instantiateVariableFont

OUT = pathlib.Path(sys.argv[1]); OUT.mkdir(parents=True, exist_ok=True)
F = pathlib.Path(sys.argv[2])

_fonts = {}
def font(name, wght=None):
    k = (name, wght)
    if k not in _fonts:
        f = TTFont(F / name)
        if wght and "fvar" in f:
            f = instantiateVariableFont(f, {"wght": wght})
        _fonts[k] = f
    return _fonts[k]

def text_path(txt, fname, size, x, y, anchor="middle", tracking=0, wght=None):
    """Devuelve 'd' de un texto. (x,y) = línea base; tracking en em."""
    f = font(fname, wght); gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f["head"].unitsPerEm
    hmtx = f["hmtx"]; s = size / upm
    names = [cmap.get(ord(c), ".notdef") for c in txt]
    adv = [hmtx[n][0] * s + tracking * size for n in names]
    width = sum(adv) - tracking * size
    cx = x - (width / 2 if anchor == "middle" else width if anchor == "end" else 0)
    pen = SVGPathPen(gs); d = []
    for n, a in zip(names, adv):
        pen = SVGPathPen(gs)
        tp = TransformPen(pen, (s, 0, 0, -s, cx, y))
        gs[n].draw(tp); d.append(pen.getCommands()); cx += a
    return " ".join(d), width

GOLD = """<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#FBE6A0"/><stop offset=".32" stop-color="#E2B649"/>
  <stop offset=".62" stop-color="#B9872C"/><stop offset=".82" stop-color="#E9C766"/><stop offset="1" stop-color="#C99A35"/></linearGradient>"""

# --- geometría del monograma (viewBox 600x600, centro 300,300) ---
A = "M214 58 L290 58 L436 528 L370 528 L251 146 L126 528 L60 528 Z"
H = "M366 120 L432 120 L558 528 L492 528 Z"
BAR = "M139 286 L483 286 L487 299 L135 299 Z"
WINDOW = '<rect x="203" y="301" width="182" height="46" fill="#000"/>'   # hueco de "COACHING" en la pata derecha de la A
COACH, _ = text_path("COACHING", "Montserrat.ttf", 23, 294, 333, tracking=0.12, wght=600)
RING_R, RING_W = 226, 17

def monogram(fill="url(#gold)", uid="m"):
    letters = f'<path d="{A}"/><path d="{H}"/><path d="{BAR}"/>'
    return f"""
  <mask id="{uid}-ring" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="600">
    <rect width="600" height="600" fill="#fff"/>
    <g fill="#000" stroke="#000" stroke-width="30" stroke-linejoin="round">{letters}</g><path d="M330 300 L432 300 L500 560 L420 560 Z" fill="#000"/>
  </mask>
  <mask id="{uid}-win" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="600">
    <rect width="600" height="600" fill="#fff"/>{WINDOW}
  </mask>
  <g fill="{fill}">
    <circle cx="300" cy="300" r="{RING_R}" fill="none" stroke="{fill}" stroke-width="{RING_W}" mask="url(#{uid}-ring)"/>
    <g mask="url(#{uid}-win)">{letters}</g>
    <path d="{COACH}"/>
  </g>"""

def svg(w, h, body, bg=None, vb=None):
    vb = vb or f"0 0 {w} {h}"
    bgr = f'<rect x="-5000" y="-5000" width="10000" height="10000" fill="{bg}"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{w}" height="{h}"><defs>{GOLD}</defs>{bgr}{body}</svg>\n'

def g(body, tx=0, ty=0, s=1):
    return f'<g transform="translate({tx} {ty}) scale({s})">{body}</g>'

SIG, sigw = text_path("Adrián Herrera", "GreatVibes-Regular.ttf", 98, 300, 0)

# 1) Monograma solo
(OUT / "ah-monograma.svg").write_text(svg(600, 600, monogram()))
(OUT / "ah-monograma-blanco.svg").write_text(svg(600, 600, monogram("#FFFFFF", "w")))
(OUT / "ah-monograma-negro.svg").write_text(svg(600, 600, monogram("#0E0E0E", "k")))

# 2) Logo completo: monograma + firma
full = monogram() + f'<path d="{SIG}" fill="url(#gold)" transform="translate(0 700)"/>'
(OUT / "ah-logo-completo.svg").write_text(svg(600, 760, full, vb="0 0 600 760"))
(OUT / "ah-logo-completo-fondo-negro.svg").write_text(svg(600, 760, full, bg="#0E0E0E", vb="0 0 600 760"))

# 3) Foto de perfil (círculo negro, todo dentro de la zona circular de Instagram)
prof = (f'<circle cx="540" cy="540" r="540" fill="#0E0E0E"/>' + g(monogram(uid="p"), 540 - 300 * 1.25, 120, 1.25)
        + f'<path d="{SIG}" fill="url(#gold)" transform="translate(240 {120+1.25*560+85}) scale(1)"/>')
(OUT / "ah-perfil.svg").write_text(svg(1080, 1080, prof, bg="#0E0E0E"))

# 4) Horizontal: monograma + nombre
name, nw = text_path("ADRIÁN HERRERA", "Anton-Regular.ttf", 150, 0, 0, anchor="start", tracking=0.02)
sub, sw = text_path("COACHING · ENTRENADOR PERSONAL", "Montserrat.ttf", 40, 0, 0, anchor="start", tracking=0.18, wght=600)
hz = (g(monogram(uid="h"), 0, 0, 1) + f'<path d="{name}" fill="url(#gold)" transform="translate(660 330)"/>'
      + f'<path d="{sub}" fill="#F4F1EA" transform="translate(664 410)"/>')
W = int(664 + max(nw, sw) + 40)
(OUT / "ah-horizontal.svg").write_text(svg(W, 600, hz, vb=f"0 0 {W} 600"))
(OUT / "ah-horizontal-fondo-negro.svg").write_text(svg(W, 600, hz, bg="#0E0E0E", vb=f"0 0 {W} 600"))
print("ok", W)
