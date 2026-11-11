---
name: editorial
description: Dar a un vídeo un acabado editorial / de revista — tipografía serif con contraste de tamaños, papel y trama de puntos, maquetación tipo revista, titulares, citas y datos con aspecto de prensa. Úsala cuando el usuario pida "estilo editorial", "tipo revista", "elegante", "premium", "estilo Vogue/NYT", o el efecto muro.
---

# Editorial

Un look, no un tipo de vídeo: se aplica encima de un talking head, un documental o una pieza de motion graphics. Siempre junto con las reglas de `EDICION.md`; en vídeos de Adrián, sus colores y fuentes mandan sobre la paleta del preset.

## Lenguaje visual
- **Tipografía:** titulares en serif de display (Playfair Display, Bodoni Moda, EB Garamond, cursiva para el énfasis) + sans limpia para el cuerpo (Inter / Montserrat). Contraste de tamaños dramático: la palabra clave 3–5× más grande que el resto.
- **Maquetación de revista:** retícula clara, márgenes generosos, columnas, números de página / sección ("01 — EL ERROR"), filetes finos, pies de foto en versalitas.
- **Texturas:** papel cálido, grano fino, trama de puntos (halftone) en fotos y transiciones, recortes de papel.
- **Color:** paleta corta — un fondo (crema, negro o el de marca), un texto y **un solo acento** usado con moderación.
- **Elementos:** citas grandes entre comillas, titulares que se componen palabra a palabra, datos como en un periódico (cifra enorme + línea explicativa), subrayados y círculos a mano en el color de acento, la persona recortada delante del texto (efecto *muro*).
- **Movimiento:** sobrio y preciso — revelados con máscara, deslizamientos cortos (`shared-axis-y`), nada de rebotes ni efectos de plantilla.

## Herramientas (HyperFrames)
- Presets de look: `~/.claude/skills/hyperframes/references/look.md` y `assets/frame-presets/` — `editorial-forest`, `code-editorial`, `capsule`, `bold-poster`, `broadside`.
- Bloques del registro: `caption-editorial-emphasis` (subtítulos con dos fuentes y énfasis), `editorial-flash-overlay` (corte con flash de luz), `shared-axis-y` (cambio de palabras). Instalar con `npx hyperframes add <nombre>`; buscar más con `npx hyperframes catalog <palabra>`.
- Para el resto del vídeo usa la skill `hyperframes`.

## Comprobación
- [ ] Máximo 2 familias tipográficas y 1 color de acento.
- [ ] Cada pantalla se podría imprimir como página de revista.
- [ ] El énfasis cae en la palabra que se está diciendo.
