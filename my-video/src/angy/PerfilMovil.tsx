import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Animación: móvil con el perfil de @angysbeuty.nails estilo red social,
// se abre una publicación, doble toque con corazón y se desliza a la siguiente foto.
export const PERFIL_FRAMES = 150;

const ORO = "#B98B2A";
const ORO_CLARO = "#F8D374";
const CREMA = "#FAF7F2";
const NEGRO = "#0A0A0A";
const SERIF = "Playfair Display";
const SANS = "Montserrat";
const SCRIPT = "Great Vibes";
const ANILLO = `linear-gradient(135deg, #7A5A14, ${ORO_CLARO}, ${ORO}, #FFF1C4, #8C6A1F)`;

const FOTO1 = staticFile("angy/unas-frances-dorado.jpg");
const FOTO2 = staticFile("angy/unas-verde-glitter.jpg");
const LOGO = staticFile("angy/logo-transparente.png");
const USUARIO = "angysbeuty.nails";

const MOVIL_W = 640;
const MOVIL_H = 1290;
const MARCO = 18;
const PANTALLA_W = MOVIL_W - MARCO * 2;

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const PerfilMovil: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrada = spring({ frame, fps, config: { damping: 15, mass: 0.9 } });
  const circulo = interpolate(frame, [0, 7], [0, 150], cl);
  const titulo = spring({ frame: frame - 6, fps, config: { damping: 200 } });
  // ligero balanceo 3D del móvil
  const giroY = interpolate(entrada, [0, 1], [-25, 0]) + Math.sin(frame / 22) * 3;
  const giroX = interpolate(entrada, [0, 1], [20, 4]);

  return (
    <AbsoluteFill
      style={{
        clipPath: `circle(${circulo}% at 50% 45%)`,
        background: `radial-gradient(circle at 50% 55%, #FFF3D6 0%, ${CREMA} 55%, #EFE6D6 100%)`,
        alignItems: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 150,
          fontFamily: SCRIPT,
          fontSize: 120,
          color: ORO,
          opacity: titulo,
          transform: `translateY(${(1 - titulo) * 30}px)`,
        }}
      >
        mis trabajos
      </div>

      <div style={{ position: "absolute", top: 330, perspective: 2200 }}>
        <div
          style={{
            width: MOVIL_W,
            height: MOVIL_H,
            borderRadius: 96,
            background: "linear-gradient(145deg, #2b2b2b, #050505 40%, #1c1c1c)",
            padding: MARCO,
            boxSizing: "border-box",
            boxShadow: `0 60px 120px rgba(80,55,10,0.35), 0 0 0 3px ${ORO}55`,
            transform: `translateY(${(1 - entrada) * 1300}px) rotateY(${giroY}deg) rotateX(${giroX}deg)`,
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              borderRadius: 80,
              overflow: "hidden",
              backgroundColor: "white",
            }}
          >
            <Pantalla />
            {/* isla superior */}
            <div
              style={{
                position: "absolute",
                top: 18,
                left: "50%",
                width: 170,
                height: 48,
                marginLeft: -85,
                borderRadius: 24,
                backgroundColor: "black",
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Contenido de la pantalla ----------
const T_TOQUE = 62; // toque sobre la primera foto
const T_ABRE = 70; // se abre la publicación
const T_DOBLE = 92; // doble toque: corazón
const T_DESLIZA = 116; // pasa a la segunda foto

const Pantalla: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const abre = spring({ frame: frame - T_ABRE, fps, config: { damping: 20, mass: 0.7 } });
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-abre * 30}%)`, opacity: 1 - abre * 0.4 }}>
        <Perfil />
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${(1 - abre) * 100}%)` }}>
        <Publicacion />
      </div>
      <BarraEstado />
      {/* indicador de toque */}
      <Toque x={PANTALLA_W / 6} y={652} at={T_TOQUE} />
      <Toque x={PANTALLA_W / 2} y={520} at={T_DOBLE - 6} />
      <Toque x={PANTALLA_W / 2} y={520} at={T_DOBLE} />
    </>
  );
};

const BarraEstado: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 80,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "8px 50px 0",
      fontFamily: SANS,
      fontWeight: 700,
      fontSize: 24,
      color: NEGRO,
    }}
  >
    <span>9:41</span>
    <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <svg width="30" height="20" viewBox="0 0 30 20">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={i * 8} y={14 - i * 4} width="5" height={6 + i * 4} rx="1" fill={NEGRO} />
        ))}
      </svg>
      <svg width="40" height="20" viewBox="0 0 40 20">
        <rect x="1" y="2" width="33" height="16" rx="4" fill="none" stroke={NEGRO} strokeWidth="2" />
        <rect x="4" y="5" width="24" height="10" rx="2" fill={NEGRO} />
        <rect x="36" y="7" width="3" height="6" rx="1" fill={NEGRO} />
      </svg>
    </span>
  </div>
);

const Avatar: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: ANILLO, padding: size * 0.045, boxSizing: "border-box" }}>
    <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "white", padding: size * 0.035, boxSizing: "border-box" }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          backgroundColor: NEGRO,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <Img src={LOGO} style={{ width: "86%" }} />
      </div>
    </div>
  </div>
);

const Perfil: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const celdas = [
    { tipo: "foto", src: FOTO1 },
    { tipo: "logo" },
    { tipo: "foto", src: FOTO2 },
    { tipo: "texto" },
    { tipo: "detalle", src: FOTO1, pos: "45% 45%" },
    { tipo: "detalle", src: FOTO2, pos: "50% 60%" },
    { tipo: "detalle", src: FOTO2, pos: "30% 75%" },
    { tipo: "texto2" },
    { tipo: "detalle", src: FOTO1, pos: "70% 75%" },
  ];
  const tile = PANTALLA_W / 3;
  return (
    <div style={{ position: "absolute", inset: 0, paddingTop: 84, fontFamily: SANS, color: NEGRO }}>
      {/* usuario */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 28px 18px", fontWeight: 800, fontSize: 32 }}>
        {USUARIO}
        <svg width="18" height="12" viewBox="0 0 18 12">
          <path d="M2 2 L9 9 L16 2" stroke={NEGRO} strokeWidth="2.5" fill="none" />
        </svg>
      </div>
      {/* cabecera */}
      <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "0 28px" }}>
        <Avatar size={150} />
        <div>
          <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 40 }}>Angy Nails</div>
          <div style={{ fontWeight: 700, fontSize: 22, color: "#777", marginTop: 4 }}>Salón de manicura</div>
        </div>
      </div>
      {/* bio */}
      <div style={{ padding: "20px 28px 0", fontWeight: 700, fontSize: 24, lineHeight: 1.45 }}>
        <div>Manicuras · Nail art · Francesa</div>
        <div style={{ color: ORO }}>Agenda abierta · Pide tu cita</div>
      </div>
      {/* botones */}
      <div style={{ display: "flex", gap: 10, padding: "20px 28px" }}>
        <div
          style={{
            flex: 2,
            height: 58,
            borderRadius: 14,
            background: `linear-gradient(110deg, ${ORO}, ${ORO_CLARO}, ${ORO})`,
            color: NEGRO,
            fontWeight: 800,
            fontSize: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Pedir cita
        </div>
        <div style={{ flex: 1, height: 58, borderRadius: 14, background: "#EFEFEF", fontWeight: 800, fontSize: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>
          Mensaje
        </div>
      </div>
      {/* pestaña cuadrícula */}
      <div style={{ display: "flex", justifyContent: "center", borderBottom: `3px solid ${NEGRO}`, width: tile, marginLeft: 0, paddingBottom: 12 }}>
        <svg width="30" height="30" viewBox="0 0 30 30">
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={c * 10 + 1} y={r * 10 + 1} width="8" height="8" fill={NEGRO} />))}
        </svg>
      </div>
      {/* cuadrícula de publicaciones */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 2, marginTop: 2 }}>
        {celdas.map((c, i) => {
          const p = spring({ frame: frame - 16 - i * 3, fps, config: { damping: 14 } });
          const pulsada = c.tipo === "foto" && i === 0 ? interpolate(frame, [T_TOQUE, T_TOQUE + 4, T_TOQUE + 8], [1, 0.92, 1], cl) : 1;
          return (
            <div
              key={i}
              style={{
                width: tile - 2,
                height: (tile - 2) * 1.25,
                overflow: "hidden",
                transform: `scale(${(0.6 + p * 0.4) * pulsada})`,
                opacity: p,
                backgroundColor: c.tipo === "texto" ? CREMA : NEGRO,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {c.tipo === "foto" && <Img src={c.src!} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
              {c.tipo === "detalle" && (
                <Img src={c.src!} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: c.pos, transform: "scale(1.9)" }} />
              )}
              {c.tipo === "logo" && <Img src={LOGO} style={{ width: "88%" }} />}
              {c.tipo === "texto2" && (
                <div style={{ textAlign: "center", fontFamily: SERIF, fontWeight: 900, fontSize: 32, lineHeight: 1.15, color: ORO_CLARO }}>
                  NAIL
                  <br />
                  ART
                  <div style={{ fontFamily: SCRIPT, fontWeight: 400, fontSize: 34, color: "white", marginTop: 6 }}>a tu gusto</div>
                </div>
              )}
              {c.tipo === "texto" && (
                <div style={{ textAlign: "center", fontFamily: SERIF, fontWeight: 900, fontSize: 30, lineHeight: 1.15, color: ORO }}>
                  AGENDA
                  <br />
                  ABIERTA
                  <div style={{ fontFamily: SCRIPT, fontWeight: 400, fontSize: 34, color: NEGRO, marginTop: 6 }}>pide tu cita</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Publicacion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const imgH = PANTALLA_W * 1.25;
  const desliza = spring({ frame: frame - T_DESLIZA, fps, config: { damping: 18, mass: 0.8 } });
  const corazon = spring({ frame: frame - T_DOBLE, fps, config: { damping: 8, mass: 0.6 } });
  const corazonFuera = interpolate(frame, [T_DOBLE + 14, T_DOBLE + 22], [1, 0], cl);
  const megusta = frame >= T_DOBLE;
  const latido = interpolate(frame, [T_DOBLE, T_DOBLE + 5, T_DOBLE + 10], [1, 1.35, 1], cl);
  const textos = ["Francesa con detalles dorados", "Glitter esmeralda"];
  return (
    <div style={{ position: "absolute", inset: 0, paddingTop: 84, backgroundColor: "white", fontFamily: SANS, color: NEGRO }}>
      {/* cabecera publicación */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "6px 24px 16px" }}>
        <svg width="22" height="34" viewBox="0 0 22 34">
          <path d="M18 3 L5 17 L18 31" stroke={NEGRO} strokeWidth="3.5" fill="none" />
        </svg>
        <Avatar size={64} />
        <div>
          <div style={{ fontWeight: 800, fontSize: 26 }}>{USUARIO}</div>
          <div style={{ fontWeight: 700, fontSize: 19, color: "#777" }}>Angy Nails</div>
        </div>
      </div>
      {/* carrusel */}
      <div style={{ position: "relative", width: PANTALLA_W, height: imgH, overflow: "hidden" }}>
        <div style={{ display: "flex", width: PANTALLA_W * 2, transform: `translateX(${-desliza * PANTALLA_W}px)` }}>
          {[FOTO1, FOTO2].map((src, i) => (
            <Img key={i} src={src} style={{ width: PANTALLA_W, height: imgH, objectFit: "cover" }} />
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            top: 22,
            right: 22,
            padding: "6px 14px",
            borderRadius: 20,
            backgroundColor: "rgba(0,0,0,0.6)",
            color: "white",
            fontWeight: 700,
            fontSize: 20,
          }}
        >
          {desliza > 0.5 ? 2 : 1}/2
        </div>
        {/* corazón del doble toque */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: frame >= T_DOBLE ? corazonFuera : 0,
          }}
        >
          <Corazon size={220} relleno="white" style={{ transform: `scale(${corazon})`, filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.35))" }} />
        </div>
      </div>
      {/* acciones */}
      <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "18px 24px 6px" }}>
        <Corazon size={46} relleno={megusta ? "#E5383B" : "none"} trazo={megusta ? "#E5383B" : NEGRO} style={{ transform: `scale(${latido})` }} />
        <svg width="44" height="44" viewBox="0 0 24 24">
          <path d="M20.6 16.2A9 9 0 1 0 17 19.9L21 21Z" fill="none" stroke={NEGRO} strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <svg width="44" height="44" viewBox="0 0 24 24">
          <path d="M22 3 9.2 10.1M22 3l-7 18-3.8-7.9L3 10.1Z" fill="none" stroke={NEGRO} strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <div style={{ flex: 1, display: "flex", justifyContent: "center", gap: 8 }}>
          {[0, 1].map((i) => (
            <div key={i} style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: (desliza > 0.5 ? 1 : 0) === i ? ORO : "#CCC" }} />
          ))}
        </div>
        <svg width="40" height="44" viewBox="0 0 20 24">
          <path d="M3 2h14v20l-7-6-7 6Z" fill="none" stroke={NEGRO} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{ padding: "8px 24px", fontSize: 24, lineHeight: 1.4 }}>
        <span style={{ fontWeight: 800 }}>{USUARIO}</span>{" "}
        <span style={{ fontWeight: 700 }}>{textos[desliza > 0.5 ? 1 : 0]}</span>
        <div style={{ color: ORO, fontWeight: 800 }}>#unas #manicura #nailart</div>
      </div>
    </div>
  );
};

const Corazon: React.FC<{ size: number; relleno: string; trazo?: string; style?: React.CSSProperties }> = ({
  size,
  relleno,
  trazo,
  style,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={style}>
    <path
      d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 4.3 2.4.7-1.2 2.1-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21Z"
      fill={relleno}
      stroke={trazo ?? relleno}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

const Toque: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const frame = useCurrentFrame();
  const f = frame - at;
  if (f < 0 || f > 10) return null;
  const s = interpolate(f, [0, 10], [0.4, 1.4]);
  const o = interpolate(f, [0, 3, 10], [0, 0.7, 0]);
  return (
    <div
      style={{
        position: "absolute",
        left: x - 50,
        top: y - 50,
        width: 100,
        height: 100,
        borderRadius: "50%",
        backgroundColor: "rgba(120,120,120,0.45)",
        border: "3px solid rgba(255,255,255,0.9)",
        transform: `scale(${s})`,
        opacity: o,
      }}
    />
  );
};
