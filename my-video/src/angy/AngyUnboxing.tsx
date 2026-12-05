import {
  AbsoluteFill,
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import { SEGMENTS, WORDS } from "./data";

// Fuentes guardadas en public/fonts (el render no descarga de Google)
const SERIF = "Playfair Display";
const SANS = "Montserrat";
const SCRIPT = "Great Vibes";
[
  [SERIF, "700", "PlayfairDisplay-700"],
  [SERIF, "900", "PlayfairDisplay-900"],
  [SANS, "700", "Montserrat-700"],
  [SANS, "800", "Montserrat-800"],
  [SCRIPT, "400", "GreatVibes-400"],
].forEach(([family, weight, file]) =>
  loadFont({ family, weight, url: staticFile(`fonts/${file}.woff2`), format: "woff2" }),
);

// Marca Angy Nails: blanco y dorado
const ORO = "#B98B2A";
const ORO_CLARO = "#F8D374";
const CREMA = "#FAF7F2";
const NEGRO = "#0A0A0A";
const ORO_DEGRADADO = `linear-gradient(135deg, #8C6A1F 0%, ${ORO_CLARO} 45%, ${ORO} 70%, #7A5A14 100%)`;

export const FPS = 30;
const VIDEO = staticFile("angy/unboxing.mov");

// ---------- Línea de tiempo ----------
const segFrames = SEGMENTS.map((s) => Math.round((s.out - s.in) * FPS));
const segStart: number[] = [];
segFrames.reduce((acc, d, i) => {
  segStart[i] = acc;
  return acc + d;
}, 0);
export const TALK_FRAMES = segFrames.reduce((a, b) => a + b, 0);
const BROLL_FRAMES = 90;
const CTA_FRAMES = 120;
export const TOTAL_FRAMES = TALK_FRAMES + BROLL_FRAMES + CTA_FRAMES;

/** Convierte un segundo del vídeo original en un fotograma del montaje. */
const srcToOut = (t: number): number => {
  for (let i = 0; i < SEGMENTS.length; i++) {
    const s = SEGMENTS[i];
    if (t >= s.in - 0.05 && t <= s.out + 0.05) {
      return segStart[i] + Math.round((Math.max(t, s.in) - s.in) * FPS);
    }
  }
  return -1;
};

// ---------- Subtítulos (2-3 palabras por golpe) ----------
type Chunk = { words: { t: string; from: number; to: number }[]; from: number; to: number };
const KEYWORDS = ["increíble", "maravilla", "sueño", "calidad", "detalles", "exclusiva", "Staleks", "gigante", "encanta"];
const limpia = (t: string) => t.replace(/[,.]/g, "");

const CHUNKS: Chunk[] = (() => {
  const segDe = (t: number) => SEGMENTS.findIndex((s) => t >= s.in - 0.05 && t <= s.out + 0.05);
  const mapped = WORDS.map((w) => ({
    t: w.t,
    seg: segDe((w.s + w.e) / 2),
    from: srcToOut(Math.max(w.s, SEGMENTS[segDe((w.s + w.e) / 2)]?.in ?? w.s)),
    to: srcToOut(Math.min(w.e, SEGMENTS[segDe((w.s + w.e) / 2)]?.out ?? w.e)),
  })).filter(
    (w) => w.from >= 0,
  );
  const chunks: Chunk[] = [];
  let cur: Chunk | null = null;
  mapped.forEach((w, i) => {
    const prev = mapped[i - 1];
    const corta =
      !cur ||
      cur.words.length >= 3 ||
      (prev && prev.seg !== w.seg) ||
      (prev && w.from - prev.to > 9) ||
      (prev && /[,.]$/.test(prev.t));
    if (corta) {
      cur = { words: [], from: w.from, to: w.to };
      chunks.push(cur);
    }
    cur!.words.push({ t: w.t, from: w.from, to: w.to });
    cur!.to = Math.max(w.to, w.from + 6);
  });
  chunks.forEach((c, i) => {
    const next = chunks[i + 1];
    c.to = next ? Math.min(next.from, c.to + 12) : c.to + 12;
  });
  return chunks;
})();

// ---------- Tarjetas (capítulos y frase a pantalla completa) ----------
const CAPITULOS = [
  { n: "01", titulo: "LAS TIJERAS", at: 7.95 },
  { n: "02", titulo: "OTRA TIJERA", at: 48.75 },
  { n: "03", titulo: "LAS FRESAS", at: 93.1 },
  { n: "04", titulo: "LA LIMA", at: 129.3 },
].map((c) => ({ ...c, from: srcToOut(c.at) }));
const CAPITULO_FRAMES = 30;

const FRASE = { from: srcToOut(83.44), to: srcToOut(87.18) };

// ================================================================
export const AngyUnboxing: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: NEGRO }}>
      {/* Plano hablado con cortes y zooms */}
      {SEGMENTS.map((s, i) => (
        <Sequence key={i} from={segStart[i]} durationInFrames={segFrames[i]} name={`Clip ${i + 1}`}>
          <Clip trimIn={s.in} zoom={s.zoom} dur={segFrames[i]} />
        </Sequence>
      ))}

      {/* Palabras clave gigantes en dorado */}
      <Sequence durationInFrames={TALK_FRAMES} name="Palabras clave">
        <PalabrasClave />
      </Sequence>

      {/* Subtítulos */}
      <Sequence durationInFrames={TALK_FRAMES} name="Subtítulos">
        <Subtitulos />
      </Sequence>

      {/* Gancho */}
      <Sequence durationInFrames={segFrames[0] + segFrames[1]} name="Gancho">
        <Gancho />
      </Sequence>

      {/* Frase a pantalla completa */}
      <Sequence from={FRASE.from} durationInFrames={FRASE.to - FRASE.from} name="Frase Staleks">
        <FraseCompleta />
      </Sequence>

      {/* Capítulos */}
      {CAPITULOS.map((c) => (
        <Sequence key={c.n} from={c.from} durationInFrames={CAPITULO_FRAMES} name={`Capítulo ${c.n}`}>
          <Capitulo n={c.n} titulo={c.titulo} />
        </Sequence>
      ))}

      {/* Resultados (fotos de uñas) */}
      <Sequence from={TALK_FRAMES} durationInFrames={BROLL_FRAMES} name="Resultados">
        <Resultados />
      </Sequence>

      {/* Cierre */}
      <Sequence from={TALK_FRAMES + BROLL_FRAMES} durationInFrames={CTA_FRAMES} name="Cierre">
        <Cierre />
      </Sequence>
    </AbsoluteFill>
  );
};

// ---------- Componentes ----------
const Clip: React.FC<{ trimIn: number; zoom: number; dur: number }> = ({ trimIn, zoom, dur }) => {
  const frame = useCurrentFrame();
  const empuje = interpolate(frame, [0, dur], [0, 0.03]);
  return (
    <AbsoluteFill style={{ transform: `scale(${zoom + empuje})` }}>
      <OffthreadVideo
        src={VIDEO}
        trimBefore={Math.round(trimIn * FPS)}
        volume={(f) => interpolate(f, [0, 2, dur - 2, dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </AbsoluteFill>
  );
};

const Subtitulos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enTarjeta =
    CAPITULOS.some((c) => frame >= c.from && frame < c.from + CAPITULO_FRAMES) ||
    (frame >= FRASE.from && frame < FRASE.to);
  const chunk = CHUNKS.find((c) => frame >= c.from && frame < c.to);
  if (!chunk || enTarjeta) return null;
  const pop = spring({ frame: frame - chunk.from, fps, config: { damping: 14, mass: 0.5 } });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", top: 1180 }}>
      <div
        style={{
          display: "flex",
          gap: "0 18px",
          flexWrap: "wrap",
          justifyContent: "center",
          maxWidth: 860,
          transform: `scale(${0.85 + pop * 0.15})`,
          opacity: pop,
        }}
      >
        {chunk.words.map((w, i) => {
          const clave = KEYWORDS.includes(limpia(w.t));
          const dicha = frame >= w.from;
          return (
            <span
              key={i}
              style={{
                fontFamily: SANS,
                fontWeight: 800,
                fontSize: 64,
                color: clave ? ORO_CLARO : "white",
                opacity: dicha ? 1 : 0.6,
                textShadow: "0 4px 18px rgba(0,0,0,0.75), 0 0 2px rgba(0,0,0,0.9)",
              }}
            >
              {w.t}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const PalabrasClave: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ocupado =
    frame < segFrames[0] + segFrames[1] ||
    CAPITULOS.some((c) => frame >= c.from - 3 && frame < c.from + CAPITULO_FRAMES) ||
    (frame >= FRASE.from - 3 && frame < FRASE.to);
  if (ocupado) return null;
  const palabra = CHUNKS.flatMap((c) => c.words)
    .filter((w) => KEYWORDS.includes(limpia(w.t)))
    .find((w) => frame >= w.from && frame < w.from + 26);
  if (!palabra) return null;
  const f = frame - palabra.from;
  const p = spring({ frame: f, fps, config: { damping: 10, mass: 0.6 } });
  const salida = interpolate(f, [20, 26], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 300 }}>
      <div
        style={{
          fontFamily: SERIF,
          fontWeight: 900,
          fontSize: 150,
          letterSpacing: -2,
          backgroundImage: ORO_DEGRADADO,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          filter: "drop-shadow(0 0 3px rgba(0,0,0,0.95)) drop-shadow(0 0 14px rgba(0,0,0,0.7)) drop-shadow(0 8px 24px rgba(0,0,0,0.6))",
          transform: `scale(${0.4 + p * 0.6}) rotate(${(1 - p) * -6}deg)`,
          opacity: p * salida,
        }}
      >
        {limpia(palabra.t)}
      </div>
    </AbsoluteFill>
  );
};

const Gancho: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const linea1 = "Por fin me llegaron mis";
  const letras = Math.floor(interpolate(frame, [0, 18], [0, linea1.length], { extrapolateRight: "clamp" }));
  const grande = spring({ frame: frame - 14, fps, config: { damping: 9, mass: 0.7 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", top: 230 }}>
      <div
        style={{
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 58,
          color: "white",
          textShadow: "0 4px 18px rgba(0,0,0,0.8)",
        }}
      >
        {linea1.slice(0, letras)}
      </div>
      <div
        style={{
          fontFamily: SERIF,
          fontWeight: 900,
          fontSize: 170,
          lineHeight: 1,
          marginTop: 10,
          backgroundImage: ORO_DEGRADADO,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          filter: "drop-shadow(0 0 3px rgba(0,0,0,0.95)) drop-shadow(0 0 16px rgba(0,0,0,0.7)) drop-shadow(0 10px 30px rgba(0,0,0,0.6))",
          transform: `scale(${0.3 + grande * 0.7})`,
          opacity: grande,
        }}
      >
        STALEKS
      </div>
      <div
        style={{
          fontFamily: SCRIPT,
          fontSize: 80,
          color: "white",
          marginTop: -6,
          opacity: interpolate(frame, [28, 38], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          textShadow: "0 4px 18px rgba(0,0,0,0.8)",
        }}
      >
        unboxing
      </div>
    </AbsoluteFill>
  );
};

/** Transición circular de entrada y salida, como en el vídeo de referencia */
const useCirculo = (dur: number) => {
  const frame = useCurrentFrame();
  const r = interpolate(frame, [0, 6, dur - 5, dur], [0, 150, 150, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return `circle(${r}% at 50% 45%)`;
};

const Capitulo: React.FC<{ n: string; titulo: string }> = ({ n, titulo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip = useCirculo(CAPITULO_FRAMES);
  const num = spring({ frame, fps, config: { damping: 12 } });
  const letras = Math.floor(interpolate(frame, [5, 18], [0, titulo.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <AbsoluteFill
      style={{ backgroundColor: CREMA, clipPath: clip, justifyContent: "center", alignItems: "center" }}
    >
      <div
        style={{
          fontFamily: SERIF,
          fontWeight: 900,
          fontSize: 420,
          lineHeight: 1,
          backgroundImage: ORO_DEGRADADO,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          transform: `translateY(${(1 - num) * 80}px) scale(${0.8 + num * 0.2})`,
        }}
      >
        {n}
      </div>
      <div style={{ width: 300 * num, height: 6, background: ORO, borderRadius: 3, margin: "20px 0 30px" }} />
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 84, color: NEGRO, letterSpacing: 6 }}>
        {titulo.slice(0, letras)}
      </div>
    </AbsoluteFill>
  );
};

const FraseCompleta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = FRASE.to - FRASE.from;
  const clip = useCirculo(dur);
  const palabras = WORDS.filter((w) => w.s >= 83.4 && w.s < 85.6).map((w) => ({
    t: w.t,
    from: srcToOut(w.s) - FRASE.from,
  }));
  const marca = spring({ frame: frame - (srcToOut(85.64) - FRASE.from), fps, config: { damping: 9, mass: 0.7 } });
  return (
    <AbsoluteFill
      style={{ backgroundColor: NEGRO, clipPath: clip, justifyContent: "center", alignItems: "center" }}
    >
      <div style={{ display: "flex", gap: 22, flexWrap: "wrap", justifyContent: "center", maxWidth: 900 }}>
        {palabras.map((w, i) => {
          const p = spring({ frame: frame - w.from, fps, config: { damping: 200 } });
          return (
            <span
              key={i}
              style={{
                fontFamily: SERIF,
                fontWeight: 700,
                fontSize: 84,
                color: "white",
                opacity: p,
                transform: `translateY(${(1 - p) * 30}px)`,
              }}
            >
              {w.t}
            </span>
          );
        })}
      </div>
      <div
        style={{
          fontFamily: SERIF,
          fontWeight: 900,
          fontSize: 200,
          marginTop: 30,
          backgroundImage: ORO_DEGRADADO,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          transform: `scale(${0.3 + marca * 0.7})`,
          opacity: marca,
        }}
      >
        STALEKS
      </div>
      <div style={{ fontFamily: SCRIPT, fontSize: 90, color: ORO_CLARO, marginTop: 10, opacity: marca }}>
        es un sueño
      </div>
    </AbsoluteFill>
  );
};

const Resultados: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip = useCirculo(BROLL_FRAMES);
  const fotos = [
    { src: "angy/unas-frances-dorado.jpg", x: -170, rot: -8, delay: 0 },
    { src: "angy/unas-verde-glitter.jpg", x: 170, rot: 8, delay: 8 },
  ];
  const titulo = spring({ frame: frame - 4, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ backgroundColor: CREMA, clipPath: clip, alignItems: "center" }}>
      <div
        style={{
          marginTop: 250,
          fontFamily: SCRIPT,
          fontSize: 110,
          color: ORO,
          opacity: titulo,
          transform: `translateY(${(1 - titulo) * 30}px)`,
        }}
      >
        el resultado
      </div>
      <div style={{ position: "absolute", top: 560, width: "100%", height: 900, perspective: 1600 }}>
        {fotos.map((f, i) => {
          const p = spring({ frame: frame - f.delay, fps, config: { damping: 14 } });
          const flota = Math.sin((frame + i * 20) / 14) * 10;
          return (
            <Img
              key={i}
              src={staticFile(f.src)}
              style={{
                position: "absolute",
                left: "50%",
                top: 0,
                width: 460,
                height: 610,
                objectFit: "cover",
                borderRadius: 28,
                border: `6px solid ${ORO_CLARO}`,
                boxShadow: "0 30px 60px rgba(0,0,0,0.3)",
                transform: `translateX(calc(-50% + ${f.x * p}px)) translateY(${(1 - p) * 500 + flota}px) rotateY(${(f.x > 0 ? -1 : 1) * 18 * p}deg) rotateZ(${f.rot * p}deg)`,
                opacity: p,
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Cierre: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = spring({ frame, fps, config: { damping: 14 } });
  const t1 = spring({ frame: frame - 12, fps, config: { damping: 200 } });
  const t2 = spring({ frame: frame - 20, fps, config: { damping: 9, mass: 0.7 } });
  const t3 = spring({ frame: frame - 32, fps, config: { damping: 200 } });
  const brillo = interpolate(frame % 60, [0, 60], [-120, 220]);
  return (
    <AbsoluteFill style={{ backgroundColor: NEGRO, alignItems: "center", justifyContent: "center" }}>
      <Img
        src={staticFile("angy/logo-transparente.png")}
        style={{ width: 720, opacity: logo, transform: `scale(${0.85 + logo * 0.15})`, marginTop: -160 }}
      />
      <div
        style={{
          fontFamily: SERIF,
          fontWeight: 700,
          fontSize: 70,
          letterSpacing: 10,
          color: "white",
          marginTop: 70,
          opacity: t1,
        }}
      >
        AGENDA ABIERTA
      </div>
      <div
        style={{
          fontFamily: SERIF,
          fontWeight: 900,
          fontSize: 120,
          marginTop: 10,
          backgroundImage: `linear-gradient(110deg, ${ORO} ${brillo - 40}%, #FFF6D8 ${brillo}%, ${ORO} ${brillo + 40}%)`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          transform: `scale(${0.4 + t2 * 0.6})`,
          opacity: t2,
        }}
      >
        PIDE TU CITA
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 52, color: ORO_CLARO, marginTop: 40, opacity: t3 }}>
        @angysbeuty.nails
      </div>
    </AbsoluteFill>
  );
};
