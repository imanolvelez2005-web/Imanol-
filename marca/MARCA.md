---
# Tokens de marca (normativos). HyperFrames los lee como design spec.
colors:
  negro: "#0E0E0E"
  dorado: "#D4A93A"
  dorado-claro: "#F2D27A"
  dorado-oscuro: "#B9872C"
  crema: "#F4F1EA"
  rojo-antes: "#E0362C"   # solo para la palabra "ANTES" en antes/después
typography:
  titulos: { family: "Anton", weight: 400, transform: uppercase, file: "marca/fuentes/Anton-Regular.ttf" }
  textos: { family: "Montserrat", weights: [600, 700, 900] }
  firma: { family: "Great Vibes", file: "marca/fuentes/GreatVibes-Regular.ttf", uso: "solo la firma Adrián Herrera" }
gold-gradient: ["#FBE6A0", "#E2B649", "#B9872C", "#E9C766", "#C99A35"]
---

# Guía de marca · Adrián Herrera Coaching

## Quién es
- **Nombre:** Adrián Herrera · Instagram **@coach_adri.away** (verificado).
- **Qué hace:** entrenador personal. Asesoramiento **online** y **presencial en Lasarte-Oria (Gipuzkoa, España)**.
- **Público:** sobre todo **mujeres** que quieren cambiar su físico (glúteo, pierna, definición, pérdida de grasa) y ganar confianza.
- **Oferta de entrada:** consultoría **GRATIS** por WhatsApp → `wa.me/message/R2BKRU7NVHFYB1`.
- **Lema:** **"Construye tu mejor versión"**.

## Personalidad y tono
- Cercano pero exigente: un entrenador que te dice la verdad porque quiere que llegues.
- Habla de tú, frases cortas, verbos de acción. Motiva con hechos (resultados reales), no con frases vacías.
- Sí: "constancia", "proceso", "tu mejor versión", "resultados reales", "paso a paso".
- No: promesas milagro ("en 7 días"), culpabilizar el cuerpo, jerga técnica sin explicar.

## Logo
Archivos en `marca/logo/` (SVG vectorial + PNG):
| Archivo | Uso |
| --- | --- |
| `perfil-instagram-1080.png` | Foto de perfil de Instagram/WhatsApp |
| `logo-completo-*.png/svg` | Monograma + firma. Portadas, cierre de vídeos, documentos |
| `monograma-dorado-transparente.png` | Marca de agua en vídeos, sellos |
| `monograma-blanco/negro-transparente.png` | Sobre fotos claras/oscuras donde el dorado no se lea |
| `logo-horizontal-*.png/svg` | Banners, web, YouTube, tarjetas |

Reglas: no deformar, no cambiar colores fuera de dorado/blanco/negro, dejar aire alrededor (mínimo la altura de la "A" × 0,25), no ponerlo sobre fondos recargados sin capa oscura.
El SVG se regenera con `marca/herramientas/logo.py` (geometría y firma convertidas a trazados).

## Colores
- **Negro `#0E0E0E`**: fondo principal.
- **Dorado `#D4A93A`** (y degradado metálico): titulares, logo, palabra destacada.
- **Crema `#F4F1EA`**: textos secundarios sobre negro.
- **Rojo `#E0362C`**: solo "ANTES" en antes/después. Nunca como color de marca.
- Prohibido: textos rojos sueltos, fondos de papel arrugado, mezclar 3+ estilos de letra en una portada.

## Tipografías
- **Títulos:** Anton, MAYÚSCULAS, gruesa y condensada.
- **Textos y subtítulos:** Montserrat 700–900.
- **Firma:** Great Vibes, solo "Adrián Herrera".

## Instagram
- **Nombre del perfil:** `Adrián Herrera | Entrenador personal`
- **Bio propuesta:**
  > Construye tu mejor versión 🏆
  > Entreno a mujeres que quieren resultados reales 💪
  > Online · Presencial en Lasarte-Oria 📍
  > 👇 Consulta GRATIS por WhatsApp
  (Cuando tengas el número, añade una prueba: "+X transformaciones".)
- **Destacadas** (`marca/destacadas/`, 1080×1920, icono centrado): resultados · cambios · testimonios · mi-historia · online · presencial · consulta · tips.
- **Portadas de reels:** texto dentro de la franja central (lo que se ve en la cuadrícula 3:4 es el centro: deja 300 px libres arriba y abajo).

## Pilares de contenido
| Pilar | Formato | Estilo |
| --- | --- | --- |
| Resultados | Antes/después, casos de éxito | Fondo negro, "ANTES" rojo / "DESPUÉS" dorado, logo |
| Técnica y consejos | Reel hablando o ejercicio en el gimnasio | Gancho dorado arriba, subtítulos marca, palabras clave |
| Testimonios | Clienta hablando | Cita grande en dorado + nombre |
| Mi historia / mentalidad | Reel personal | Blanco y negro con firma |
| Llamada a la acción | Cierre de cada vídeo | "CONSULTA GRATIS" |

## Reglas de edición de vídeo
- **Estilo de movimiento:** aplica además las 6 reglas de `EDICION.md` (raíz del repo).
- **Formato:** vertical 1080×1920, 30 fps. Duración ideal 20–45 s.
- **Segundo 0:** cara + gancho ya en pantalla (nada de logos al inicio).
- **Gancho (0–3 s):** caja dorada `#D4A93A`, texto negro Anton, máximo ~6 palabras.
- **Subtítulos:** Montserrat 900, MAYÚSCULAS, blancos con borde negro, la palabra que se dice en **dorado claro `#F2D27A`**, 2–3 palabras por bloque, a ~1240 px desde arriba (encima de la zona de botones de Instagram).
- **Palabras clave:** 2–4 por vídeo en Anton dorado gigante arriba + zoom de 1,13 en la cara, con golpe de sonido.
- **Marca de agua:** monograma dorado arriba a la derecha desde el segundo 3.
- **Color:** contraste suave y un toque cálido; piel natural.
- **Audio:** voz a −14 LUFS; música (si hay) muy baja, ~12 %.
- **Cierre (3 s):** fondo negro, logo completo, "CONSULTA **GRATIS**", "Escríbeme por WhatsApp · enlace en mi perfil", "ONLINE · PRESENCIAL EN LASARTE-ORIA".
- **Zonas seguras:** nada importante en los 170 px de arriba ni por debajo de 1330 px ni bajo la columna de botones de la derecha.

## Cómo editar un vídeo (automático)
```bash
bash setup-video-skills.sh            # una vez por ordenador/sesión
python3 marca/editor/editar.py VIDEO.mov \
  --gancho "3 ERRORES EN TU SENTADILLA" \
  --claves "rodillas,espalda,profundidad" \
  [--musica cancion.mp3] [--sin-cierre] --render
```
Genera un proyecto HyperFrames editable (`VIDEO-editado/`) y `final.mp4`. Después se puede retocar a mano: cortes, palabras gigantes a pantalla completa, tarjetas, antes/después, etc.

## Pendiente de confirmar con Adrián
- Número real de transformaciones / clientas para la bio.
- Si se cambia el usuario `@coach_adri.away` (el ".away" no se entiende) — p. ej. `@adrianherrera.coach`.
