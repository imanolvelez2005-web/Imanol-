#!/usr/bin/env python3
"""
Editor de marca · Adrián Herrera Coaching
Convierte un vídeo hablado en un reel vertical con la identidad de la marca (HyperFrames).

Uso:
  python3 marca/editor/editar.py VIDEO --gancho "TEXTO DEL GANCHO" \
      [--claves "glúteos,constancia,resultados"] [--musica cancion.mp3] \
      [--salida carpeta] [--sin-cierre] [--render]

Necesita: ffmpeg, Node (npx hyperframes) y el entorno ~/.shorts-skill con faster-whisper
(lo instala setup-video-skills.sh en la raíz del repositorio).
"""
import argparse, json, html, os, re, shutil, subprocess, sys, pathlib, unicodedata

MARCA = pathlib.Path(__file__).resolve().parent.parent
WHISPER_PY = os.path.expanduser("~/.shorts-skill/bin/python")

NEGRO, DORADO, DORADO_CLARO, CREMA, ROJO = "#0E0E0E", "#D4A93A", "#F2D27A", "#F4F1EA", "#E0362C"
GSAP = '<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>'
FONTS_CSS = """
@font-face { font-family: 'Anton'; src: url('assets/fonts/Anton-Regular.ttf'); }
@font-face { font-family: 'Great Vibes'; src: url('assets/fonts/GreatVibes-Regular.ttf'); }
"""


def run(cmd, **kw):
    return subprocess.run(cmd, check=True, **kw)


def dur(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path],
                         capture_output=True, text=True, check=True).stdout
    return float(out.strip())


def norm(w):
    w = unicodedata.normalize("NFD", w.lower())
    return re.sub(r"[^a-z0-9ñ]", "", "".join(c for c in w if unicodedata.category(c) != "Mn"))


def prepare_media(src, proj):
    a = proj / "assets"
    (a / "fonts").mkdir(parents=True, exist_ok=True)
    for f in ("Anton-Regular.ttf", "GreatVibes-Regular.ttf"):
        shutil.copy(MARCA / "fuentes" / f, a / "fonts" / f)
    for f in ("monograma-dorado-transparente.png", "logo-completo-transparente.png"):
        shutil.copy(MARCA / "logo" / f, a / f)
    # vertical 1080x1920 (recorte centrado), color limpio y cálido, audio a -14 LUFS
    vf = ("scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,"
          "hqdn3d=1.5:1.5:3:3,unsharp=5:5:0.5,eq=contrast=1.07:saturation=1.06:gamma=0.99,"
          "colorbalance=rs=0.03:bs=-0.03:rm=0.02:bm=-0.02,fps=30")
    run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-vf", vf, "-c:v", "libx264", "-preset", "medium", "-crf", "18",
         "-g", "30", "-pix_fmt", "yuv420p", "-af", "highpass=f=70,loudnorm=I=-14:TP=-1.5:LRA=11", "-c:a", "aac",
         "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", str(a / "video.mp4")])
    run(["ffmpeg", "-v", "error", "-y", "-i", str(a / "video.mp4"), "-an", "-vf",
         "scale=540:960,gblur=sigma=24,eq=brightness=-0.22:saturation=0.9", "-c:v", "libx264", "-crf", "24", "-g", "30",
         "-pix_fmt", "yuv420p", str(a / "fondo.mp4")])


def transcribe(proj):
    code = r"""
import json, sys
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8")
segs, _ = m.transcribe(sys.argv[1], language="es", word_timestamps=True, vad_filter=True)
out = [{"text": w.word.strip(), "start": round(w.start, 2), "end": round(w.end, 2)} for s in segs for w in s.words]
json.dump(out, open(sys.argv[2], "w"), ensure_ascii=False)
"""
    run([WHISPER_PY, "-c", code, str(proj / "assets/video.mp4"), str(proj / "palabras.json")])
    return json.load(open(proj / "palabras.json"))


def comp(cid, body, js, css=""):
    return f"""<template>
  <style>{FONTS_CSS} #root {{ position:absolute; inset:0; overflow:hidden; }} {css}</style>
  <div id="root" data-composition-id="{cid}" data-width="1080" data-height="1920" data-layout-allow-overflow data-layout-allow-overlap>
{body}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
{js}
    window.__timelines["{cid}"] = tl;
  </script>
</template>
"""


def build(proj, words, D, gancho, claves, musica, cierre):
    END = 3.0 if cierre else 0.0
    TOTAL = round(D + END, 2)
    hosts, root_js, audio = [], [], []

    # --- palabras clave: momento en que se dicen ---
    hits = []
    for k in claves:
        kn = norm(k.split()[0])
        for i, w in enumerate(words):
            if norm(w["text"]) == kn and all(abs(w["start"] - h[1]) > 1.5 for h in hits):
                hits.append((k, w["start"]))
                break
    hits.sort(key=lambda h: h[1])

    # --- subtítulos: 2-3 palabras, palabra activa en dorado ---
    groups, cur = [], []
    for w in words:
        if cur and (len(cur) >= 3 or w["start"] - cur[-1]["end"] > 0.2 or cur[-1]["text"][-1] in ",.?!:"):
            groups.append(cur); cur = []
        cur.append(w)
    if cur: groups.append(cur)
    cb, cj = [], []
    for gi, g in enumerate(groups):
        s0 = max(0.1, round(g[0]["start"] - 0.04, 2))
        nxt = groups[gi + 1][0]["start"] - 0.04 if gi + 1 < len(groups) else D
        e = round(min(max(g[-1]["end"] + 0.2, s0 + 0.4), nxt, D), 2)
        if e <= s0: continue
        spans = " ".join(f'<span id="w{gi}-{k}" class="w">{html.escape(w["text"].strip(",.:;"))}</span>' for k, w in enumerate(g))
        cb.append(f'    <div id="g{gi}" class="clip cap" data-start="{s0}" data-duration="{round(e - s0, 2)}"><span class="ci">{spans}</span></div>')
        cj.append(f'    tl.fromTo("#g{gi} .ci", {{scale:0.85, opacity:0}}, {{scale:1, opacity:1, duration:0.12, ease:"back.out(2)"}}, {s0:.2f});')
        for k, w in enumerate(g):
            cj.append(f'    tl.fromTo("#w{gi}-{k}", {{color:"#FFFFFF"}}, {{color:"{DORADO_CLARO}", duration:0.05}}, {max(s0, w["start"]):.2f});')
            cj.append(f'    tl.to("#w{gi}-{k}", {{color:"#FFFFFF", duration:0.05}}, {max(s0 + 0.06, w["end"]):.2f});')
        cj.append(f'    tl.set("#g{gi} .ci", {{opacity:0}}, {e:.2f});')
    (proj / "compositions/subtitulos.html").write_text(comp("subtitulos", "\n".join(cb), "\n".join(cj),
        ".cap { position:absolute; left:60px; right:60px; top:1240px; text-align:center; }"
        ".ci { display:inline-block; font-family:'Montserrat',sans-serif; font-weight:900; font-size:74px; line-height:1.08;"
        " text-transform:uppercase; color:#fff; -webkit-text-stroke:10px #0E0E0E; paint-order:stroke fill; text-shadow:0 6px 0 #0E0E0E; }"
        ".w { display:inline-block; margin:0 6px; }"))
    hosts.append(("subtitulos", 0, D, 60, "captions"))

    # --- gancho (0-3 s) ---
    if gancho:
        ge = min(3.2, D)
        body = (f'<div id="gch" class="clip" data-start="0" data-duration="{ge}" style="position:absolute; left:70px; right:70px; top:230px; text-align:center;">'
                f'<div id="gch-in" style="display:inline-block; background:{DORADO}; color:{NEGRO}; font-family:Anton,sans-serif; font-size:96px; line-height:1.02;'
                f' text-transform:uppercase; padding:18px 34px 22px; border-radius:14px; box-shadow:0 18px 40px rgba(0,0,0,.45);" data-var-text="gancho">{html.escape(gancho)}</div></div>')
        js = ('tl.fromTo("#gch-in", {opacity:0, y:-40, scale:0.9}, {opacity:1, y:0, scale:1, duration:0.4, ease:"back.out(1.6)"}, 0.1);\n'
              f'tl.to("#gch-in", {{opacity:0, y:-30, filter:"blur(6px)", duration:0.2, ease:"power2.in"}}, {ge - 0.25:.2f});')
        (proj / "compositions/gancho.html").write_text(comp("gancho", body, js))
        hosts.append(("gancho", 0, ge, 70, "graphics"))
        audio.append(("whoosh", 0.05, 0.6, 0.45))

    # --- palabras clave a pantalla grande + zoom ---
    if hits:
        kb, kj = [], []
        for i, (k, t) in enumerate(hits):
            kb.append(f'<div id="k{i}" class="clip kw" data-start="{max(0, t - 0.05):.2f}" data-duration="1.3"><span id="k{i}-t">{html.escape(k)}</span></div>')
            kj.append(f'tl.fromTo("#k{i}-t", {{opacity:0, scale:1.4, filter:"blur(10px)"}}, {{opacity:1, scale:1, filter:"blur(0px)", duration:0.22, ease:"expo.out"}}, {max(0, t - 0.05):.2f});')
            kj.append(f'tl.to("#k{i}-t", {{opacity:0, filter:"blur(8px)", duration:0.18, ease:"power2.in"}}, {max(0, t - 0.05) + 1.1:.2f});')
            root_js.append(f'tl.set("#cam", {{scale:1.13, y:60}}, {max(0, t - 0.05):.2f});')
            root_js.append(f'tl.set("#cam", {{scale:1, y:0}}, {max(0, t - 0.05) + 1.3:.2f});')
            audio.append(("boom", max(0, t - 0.05), 0.7, 0.6))
        (proj / "compositions/claves.html").write_text(comp("claves", "\n".join(kb), "\n".join(kj),
            f".kw {{ position:absolute; left:40px; right:40px; top:300px; text-align:center; }}"
            f" .kw span {{ display:inline-block; font-family:Anton,sans-serif; font-size:190px; line-height:.95; text-transform:uppercase; color:{DORADO_CLARO};"
            f" -webkit-text-stroke:10px {NEGRO}; paint-order:stroke fill; text-shadow:0 0 40px rgba(226,182,73,.55), 0 10px 0 {NEGRO}; }}"))
        hosts.append(("claves", 0, D, 65, "graphics"))

    # --- marca de agua (monograma) ---
    body = (f'<img id="wm" class="clip" data-start="0" data-duration="{D}" src="assets/monograma-dorado-transparente.png"'
            f' style="position:absolute; right:56px; top:190px; width:120px; opacity:.85;" />')
    (proj / "compositions/marca-agua.html").write_text(comp("marca-agua", body, 'tl.fromTo("#wm", {opacity:0}, {opacity:.85, duration:0.4}, 3.2);'))
    hosts.append(("marca-agua", 0, D, 50, "graphics"))

    # --- cierre ---
    if cierre:
        body = (f'<div id="cz-bg" class="clip" data-start="0" data-duration="{END}" style="position:absolute; inset:0; background:radial-gradient(circle at 50% 42%, #2a2213 0%, {NEGRO} 62%);"></div>'
                f'<img id="cz-logo" class="clip" data-start="0" data-duration="{END}" src="assets/logo-completo-transparente.png" style="position:absolute; left:290px; top:300px; width:500px;" />'
                f'<div id="cz-t1" class="clip" data-start="0" data-duration="{END}" style="position:absolute; left:0; right:0; top:1000px; text-align:center; font-family:Anton,sans-serif; font-size:130px; color:#fff;">CONSULTA <span style="color:{DORADO_CLARO}">GRATIS</span></div>'
                f'<div id="cz-t2" class="clip" data-start="0" data-duration="{END}" style="position:absolute; left:0; right:0; top:1170px; text-align:center; font-family:Montserrat,sans-serif; font-weight:700; font-size:40px; color:{CREMA};">Escríbeme por WhatsApp · enlace en mi perfil</div>'
                f'<div id="cz-t3" class="clip" data-start="0" data-duration="{END}" style="position:absolute; left:0; right:0; top:1250px; text-align:center; font-family:Montserrat,sans-serif; font-weight:600; font-size:38px; letter-spacing:.12em; color:{DORADO};">ONLINE · PRESENCIAL EN LASARTE-ORIA</div>')
        js = ('tl.fromTo("#cz-bg", {opacity:0}, {opacity:1, duration:0.25}, 0);\n'
              'tl.fromTo("#cz-logo", {opacity:0, scale:0.85}, {opacity:1, scale:1, duration:0.6, ease:"expo.out"}, 0.1);\n'
              'tl.fromTo("#cz-t1", {opacity:0, y:30}, {opacity:1, y:0, duration:0.4, ease:"power4.out"}, 0.45);\n'
              'tl.fromTo("#cz-t2", {opacity:0}, {opacity:1, duration:0.4}, 0.7);\n'
              'tl.fromTo("#cz-t3", {opacity:0}, {opacity:1, duration:0.4}, 0.85);')
        (proj / "compositions/cierre.html").write_text(comp("cierre", body, js))
        hosts.append(("cierre", D, END, 90, "graphics"))
        audio.append(("boom", D + 0.05, 0.6, 0.6))

    # --- sonido ---
    sfx_dir = proj / "assets"
    run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anoisesrc=d=0.45:c=pink:a=0.9", "-af",
         "highpass=f=400,lowpass=f=5000,afade=t=in:d=0.22:curve=exp,afade=t=out:st=0.22:d=0.23,loudnorm=I=-20:TP=-3", "-ar", "48000", str(sfx_dir / "whoosh.wav")])
    run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anoisesrc=d=0.6:c=brown:a=0.9", "-af",
         "lowpass=f=180,afade=t=out:st=0.05:d=0.55,volume=0.9", "-ar", "48000", str(sfx_dir / "boom.wav")])
    aud = "\n".join(f'      <audio id="fx{i}" class="clip" data-start="{t:.2f}" data-duration="{d}" data-volume="{v}" src="assets/{n}.wav"></audio>'
                    for i, (n, t, v, d) in enumerate(audio))
    if musica:
        ext = pathlib.Path(musica).suffix
        shutil.copy(musica, sfx_dir / f"musica{ext}")
        aud += f'\n      <audio id="musica" class="clip" data-start="0" data-duration="{TOTAL}" data-volume="0.12" data-fade-out="1.5" src="assets/musica{ext}"></audio>'

    host_html = "\n".join(
        f'      <div id="{h}" data-composition-id="{h}" data-composition-src="compositions/{h}.html" data-start="{s}" data-duration="{d}"'
        f' data-track-index="{i + 2}" data-track-kind="{k}" data-width="1080" data-height="1920" style="position:absolute; inset:0; z-index:{z};"></div>'
        for i, (h, s, d, z, k) in enumerate(hosts))
    index = f"""<!doctype html>
<html lang="es" data-resolution="portrait" data-composition-variables='[{{"id":"gancho","type":"string","label":"Gancho","default":{json.dumps(gancho or "")}}}]'>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    {GSAP}
    <style>
      * {{ margin:0; padding:0; box-sizing:border-box; }}
      html, body {{ margin:0; width:1080px; height:1920px; overflow:hidden; background:{NEGRO}; }}
      #root {{ position:relative; width:100%; height:100%; background:{NEGRO}; }}
      #fondo {{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }}
      #cam {{ position:absolute; inset:0; overflow:hidden; transform-origin:50% 45%; z-index:5; }}
      #video {{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL}" data-width="1080" data-height="1920">
      <video id="fondo" class="clip" data-start="0" data-duration="{D}" data-track-index="0" src="assets/fondo.mp4" muted playsinline></video>
      <div id="cam"><video id="video" class="clip" data-start="0" data-duration="{D}" data-track-index="1" src="assets/video.mp4" data-has-audio="true" playsinline></video></div>
{host_html}
{aud}
    </div>
    <script>
      const tl = gsap.timeline({{ paused: true }});
      tl.set("#cam", {{scale:1, y:0}}, 0);
      {chr(10).join("      " + j for j in root_js)}
      tl.set({{}}, {{}}, {TOTAL});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
"""
    (proj / "index.html").write_text(index)
    return TOTAL, hits


def main():
    ap = argparse.ArgumentParser(description="Editor de marca Adrián Herrera Coaching")
    ap.add_argument("video")
    ap.add_argument("--gancho", default="", help="Texto del gancho (0-3 s), en mayúsculas cortas")
    ap.add_argument("--claves", default="", help="Palabras clave separadas por comas que saldrán en grande")
    ap.add_argument("--musica", default=None)
    ap.add_argument("--salida", default=None)
    ap.add_argument("--sin-cierre", action="store_true")
    ap.add_argument("--render", action="store_true")
    a = ap.parse_args()
    src = pathlib.Path(a.video).resolve()
    proj = pathlib.Path(a.salida or (src.parent / f"{src.stem}-editado")).resolve()
    if not proj.exists():
        run(["npx", "-y", "hyperframes", "init", str(proj), "--example", "blank", "--non-interactive",
             "--skip-skills", "--skill=hyperframes", "--resolution", "portrait"], capture_output=True)
    (proj / "compositions").mkdir(exist_ok=True)
    print("1/4 Preparando vídeo vertical y color…"); prepare_media(src, proj)
    D = round(dur(str(proj / "assets/video.mp4")) - 0.05, 2)
    print("2/4 Transcribiendo…"); words = transcribe(proj)
    print("   ", " ".join(w["text"] for w in words))
    claves = [c.strip() for c in a.claves.split(",") if c.strip()]
    print("3/4 Montando con la marca…")
    total, hits = build(proj, words, D, a.gancho.strip(), claves, a.musica, not a.sin_cierre)
    print(f"    duración {total}s · claves encontradas: {[h[0] for h in hits]}")
    if a.render:
        print("4/4 Renderizando…")
        run(["npx", "-y", "hyperframes", "render", "-o", "final.mp4"], cwd=proj)
        print("Listo:", proj / "final.mp4")
    else:
        print("Proyecto listo en", proj, "→ revisa con: npx hyperframes check && npx hyperframes render -o final.mp4")


if __name__ == "__main__":
    main()
