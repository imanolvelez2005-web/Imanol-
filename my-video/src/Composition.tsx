import {
  AbsoluteFill,
  Composition,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = {
  titulo: string;
  subtitulo: string;
};

export const MyComposition = () => {
  return (
    <Composition
      id="TituloAnimado"
      component={TituloAnimado}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        titulo: "Mi primer vídeo",
        subtitulo: "hecho con Remotion",
      }}
    />
  );
};

export const TituloAnimado: React.FC<Props> = ({ titulo, subtitulo }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Fondo: degradado que gira lentamente
  const angulo = interpolate(frame, [0, durationInFrames], [120, 240]);

  // Entrada del título palabra a palabra
  const palabras = titulo.split(" ");

  // Línea decorativa
  const linea = spring({ frame: frame - 25, fps, config: { damping: 200 } });

  // Subtítulo
  const sub = spring({ frame: frame - 40, fps, config: { damping: 200 } });

  // Salida final (último segundo)
  const salida = interpolate(
    frame,
    [durationInFrames - 30, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Zoom muy suave durante todo el vídeo
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.08]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${angulo}deg, #0f172a, #4c1d95 55%, #db2777)`,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, Helvetica, Arial, sans-serif",
      }}
    >
      <div
        style={{
          transform: `scale(${zoom})`,
          opacity: salida,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: 80,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0 28px",
          }}
        >
          {palabras.map((palabra, i) => {
            const p = spring({
              frame: frame - i * 6,
              fps,
              config: { damping: 12, mass: 0.6 },
            });
            return (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  fontSize: 150,
                  fontWeight: 900,
                  color: "white",
                  lineHeight: 1.05,
                  transform: `translateY(${(1 - p) * 120}px) scale(${0.6 + p * 0.4})`,
                  opacity: p,
                  textShadow: "0 12px 40px rgba(0,0,0,0.35)",
                }}
              >
                {palabra}
              </span>
            );
          })}
        </div>

        <div
          style={{
            height: 12,
            width: 420 * linea,
            borderRadius: 6,
            background: "#fde047",
            marginTop: 50,
            marginBottom: 50,
          }}
        />

        <div
          style={{
            fontSize: 70,
            fontWeight: 600,
            color: "rgba(255,255,255,0.9)",
            letterSpacing: 4,
            opacity: sub,
            transform: `translateY(${(1 - sub) * 40}px)`,
          }}
        >
          {subtitulo}
        </div>
      </div>
    </AbsoluteFill>
  );
};
