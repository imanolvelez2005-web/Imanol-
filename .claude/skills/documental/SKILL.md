---
name: documental
description: Hacer vídeos de estilo documental — narración (voz real o en off) sobre montaje de b-roll, imágenes de archivo, fotos con movimiento, mapas, fechas, cifras y entrevistas; historias de transformación, "cómo empezó todo", casos de clientas, mini-documentales. Úsala cuando el usuario diga "documental", "mini documental", "historia de...", "montaje con voz en off", "estilo Netflix".
---

# Documental

## Antes de empezar
1. Lee `EDICION.md`; si es para Adrián, `marca/MARCA.md` (historias de clientas: siempre con su permiso).
2. Metodología de referencia: `~/video-tools/OpenMontage/skills/pipelines/documentary-montage/` (executive-producer → idea → scene → asset → edit → compose) y `pipeline_defs/documentary-montage.yaml`. Si no está, `bash setup-video-skills.sh`.

## Flujo
1. **Historia** — define la pregunta o el conflicto del principio, 3 actos cortos (situación → giro → resultado) y la frase final. En reels: 45–90 s; gancho con la imagen más fuerte en el segundo 0.
2. **Guion y voz** — si hay entrevista o voz grabada, transcribe con tiempos por palabra y elige los fragmentos (sin silencios, regla 4). Si no hay voz, propón el guion de la voz en off y genérala con la skill `media-use` / Piper (OpenMontage) solo si el usuario lo aprueba.
3. **Lista de planos** — para cada frase, qué se ve: entrevista, b-roll propio, fotos de archivo, capturas, mapa, gráfica. Pide al usuario el material que falte antes de inventar nada; no uses imágenes de personas reales generadas por IA como si fueran reales.
4. **Tratamiento de imagen** — Ken Burns lento (zoom 1,00→1,08 y paneo) en fotos, gradación de color coherente y cálida, grano fino, barras o recorte cine si el formato lo permite.
5. **Grafismo documental** — rótulo de nombre + rol (lower third) al aparecer cada persona; fechas y lugares ("LASARTE-ORIA · 2024"); cifras con contador; mapas con zoom; líneas de tiempo. Todo con las reglas de `EDICION.md` (máscara, encadenado, sincronía). Combina con la skill `editorial` si se busca un look de prensa.
6. **Sonido** — música atmosférica que crece hacia el giro y se abre en el resultado; ambientes y golpes suaves en los cambios; voz a −14 LUFS, música 10–15 % bajo la voz.
7. **Montaje en HyperFrames** — transiciones transformando un objeto (regla 5) o por movimiento/forma; cortes al ritmo de la música en los tramos sin voz. Revisa con `npx hyperframes snapshot`.
8. **Entrega** — 1080×1920 (o 1920×1080 si es para YouTube), 30 fps; resumen al usuario de la estructura y el material usado.
