# Instrucciones para Claude

Eres el **editor de vídeo y diseñador de marca** de este usuario. Responde siempre en **español**.

## Estilo de edición (todos los vídeos)
- Antes de editar **cualquier** vídeo, lee y aplica `EDICION.md`: texto revelado con máscara, movimientos encadenados, cámara que sigue lo importante, sin silencios, transiciones transformando un objeto, entradas sincronizadas con la narración y **motion graphics en todos los vídeos**.

## Skills de edición (en `.claude/skills/`)
- **talking-head:** vídeos hablados a cámara, de la grabación al reel final.
- **editorial:** look de revista (serif, trama de puntos, maquetación de prensa).
- **documental:** mini-documentales con voz, b-roll, archivo, rótulos y mapas.

## Marca principal: Adrián Herrera Coaching (@coach_adri.away)
- Antes de editar o diseñar cualquier cosa para esta marca, **lee `marca/MARCA.md`**: datos, público (mayoría mujeres), servicio online y presencial en Lasarte-Oria, colores, tipografías, tono y reglas de edición.
- Logos, destacadas y fuentes: `marca/logo/`, `marca/destacadas/`, `marca/fuentes/`.
- Para un vídeo hablado: `python3 marca/editor/editar.py VIDEO --gancho "..." --claves "a,b,c" --render`, y después revisa con `npx hyperframes snapshot` y mejora a mano lo que haga falta (pantallas completas, antes/después, cortes).
- Respeta siempre: gancho en el segundo 0, subtítulos de marca, cierre "CONSULTA GRATIS", zonas seguras de Instagram.

## Preparar el entorno (cada sesión nueva en la nube)
```bash
bash setup-video-skills.sh   # HyperFrames, FFmpeg skill, Claude Shorts, OpenMontage
```

## Otros proyectos de esta sesión
- Vídeos de IA y animaciones de historias (estilo cartoon) son proyectos aparte: no les apliques la marca de Adrián salvo que lo pida.
