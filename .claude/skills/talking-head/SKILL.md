---
name: talking-head
description: Editar un vídeo de una persona hablando a cámara (reel, short, TikTok) de principio a fin — transcribir, quitar silencios y muletillas, reencuadrar 9:16, subtítulos, gancho, motion graphics, b-roll, cierre y exportar. Úsala siempre que el usuario mande un vídeo hablado o diga "talking head", "edita este vídeo", "vídeo de Adrián", "reel hablado".
---

# Talking head

Convierte una grabación cruda de alguien hablando a cámara en un reel terminado.

## Antes de empezar
1. Lee `EDICION.md` (7 reglas + catálogo de efectos). Si el vídeo es de Adrián, lee también `marca/MARCA.md`.
2. Si faltan herramientas (`~/video-tools/OpenMontage`, skill `hyperframes`): `bash setup-video-skills.sh`.
3. Metodología de referencia (léela, no la copies a ciegas): `~/video-tools/OpenMontage/skills/pipelines/talking-head/` (executive-producer → script → scene → asset → edit → compose → publish) y `pipeline_defs/talking-head.yaml`.

## Flujo
1. **Revisar el material** — `ffprobe` (duración, resolución, fps, audio) y una hoja de fotogramas (`ffmpeg -vf fps=1,scale=288:-1,tile=6x3`) para ver encuadre, luz y gestos.
2. **Transcribir con tiempos por palabra** — faster-whisper (venv de Claude Shorts o el transcriptor de la skill `media-use`). Corrige a mano nombres propios y términos de fitness.
3. **Guion de edición** — decide gancho (≤ 6 palabras, segundo 0), palabras clave (2–4), qué frases sobran, dónde va cada motion graphic (uno cada 3–5 s) y qué efecto del catálogo encaja (sobre-el-hombro para cifras, interruptores para listas, mensajes para preguntas, muro para la frase fuerte).
4. **Limpieza (regla 4)** — corta silencios > 0,35 s, muletillas, tomas repetidas; margen 0,08–0,12 s. Disimula los saltos con cambios de zoom.
5. **Reencuadre y cámara (regla 3)** — 1080×1920, 30 fps; recorte que sigue la cara; punch-in 1,05–1,15 en los énfasis.
6. **Composición en HyperFrames** — para Adrián, parte de `python3 marca/editor/editar.py VIDEO --gancho "..." --claves "a,b,c"` y retoca el proyecto generado. Añade:
   - subtítulos de marca (o `caption-editorial-emphasis` si el estilo es editorial),
   - textos con máscara (regla 1), animaciones encadenadas (regla 2), transiciones que transforman un objeto (regla 5), todo sincronizado con la palabra exacta (regla 6),
   - motion graphics y b-roll donde la persona describe algo que se puede enseñar.
   Busca antes en el registro: `npx hyperframes catalog <palabra>`.
7. **Audio** — voz a −14 LUFS, música ~12 %, golpe de sonido en cada palabra clave.
8. **Cierre** — el de la marca ("CONSULTA GRATIS"…) o el que pida el usuario.
9. **Revisar** — `npx hyperframes snapshot` en los momentos clave; pasa la lista de comprobación de `EDICION.md` y las zonas seguras de Instagram.
10. **Render y entrega** — `final.mp4` H.264, 1080×1920, 30 fps, AAC. Envíaselo al usuario con un resumen corto de lo que se ha hecho.
