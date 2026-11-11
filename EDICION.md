# Estilo de edición de vídeo (obligatorio en todos los vídeos)

Estas 7 reglas se aplican a **todos** los vídeos que edite: los de Adrián Herrera Coaching, los de IA y las animaciones de historias. En los vídeos de marca se combinan con `marca/MARCA.md`; si alguna choca con una regla de marca (zonas seguras, gancho en el segundo 0, cierre), manda la de la marca.

## 1. Revela el texto desde una máscara
- El texto **nunca aparece de golpe ni con un fundido simple**: se revela desde una máscara.
- Por defecto, cada línea sube desde abajo dentro de su caja (`overflow: hidden` + `translateY(100% → 0)`), o se usa un barrido con `clip-path: inset(...)`.
- Duración: 0,25–0,4 s, con salida `power3.out` / `expo.out`. Si hay varias líneas, desfase de 0,05–0,08 s entre ellas.
- La salida del texto va al revés (se esconde por la misma máscara).

## 2. Encadena los movimientos
- Ningún elemento se queda quieto esperando: cada animación empieza **un poco antes de que acabe la anterior** (solapamiento del 20–40 %).
- Usa timelines con offsets relativos (`"-=0.15"`) en lugar de tiempos sueltos.
- Una misma dirección de movimiento lleva al siguiente elemento: lo que sale por la izquierda da paso a lo que entra desde la derecha.

## 3. Haz que la cámara siga lo importante
- Reencuadre dinámico del plano: zoom suave (1,05–1,15) y paneo hacia lo que importa en cada momento (la cara cuando habla, las manos o el ejercicio cuando se demuestra, el texto clave cuando aparece).
- En vertical 9:16 a partir de un plano horizontal: recorte que sigue al sujeto (no un recorte fijo centrado).
- Movimientos con easing (`sine.inOut`), nunca lineales ni bruscos, salvo golpes de énfasis en las palabras clave.

## 4. Elimina silencios
- Corta silencios y pausas de más de **0,35 s**, respiraciones largas, muletillas ("eeh", "mmm") y tomas falsas o repetidas.
- Deja un margen de 0,08–0,12 s antes y después de cada frase para que no suene cortado.
- Detección: `ffmpeg -af silencedetect=noise=-35dB:d=0.35` (ajustar el umbral según el ruido de la grabación) y la transcripción con marcas de tiempo por palabra.
- Los saltos de imagen que quedan se disimulan con un cambio de zoom (punto 3).

## 5. Transforma un objeto para introducir la siguiente escena
- Las transiciones entre escenas o bloques se hacen **transformando un elemento**: una forma, una caja de texto, el logo o un objeto de la imagen crece, se mueve o cambia de forma hasta cubrir la pantalla y se convierte en el fondo o el elemento principal de la escena siguiente (match cut / morph).
- Evita los cortes secos sin motivo y las transiciones genéricas (fundidos a negro, cortinillas de plantilla).
- Ejemplos: la caja dorada del gancho se expande y se convierte en el fondo de una tarjeta; una palabra clave se escala hasta llenar el plano y revela la siguiente toma.

## 6. Sincroniza las entradas con la narración
- Cada texto, palabra clave, icono, zoom o cambio de escena entra **justo en la palabra que lo nombra** (con los tiempos por palabra de la transcripción), como mucho 1–2 frames antes.
- Los golpes de sonido y los zooms de énfasis caen en la sílaba fuerte.
- Nada aparece en pantalla antes de que se diga ni se queda mucho después de que deje de ser relevante.

## 7. Añade motion graphics en todos los vídeos
- Todo vídeo lleva motion graphics, no solo subtítulos: **al menos un elemento gráfico animado cada 3–5 s**, sincronizado con lo que se dice (regla 6).
- Qué añadir según lo que se diga:
  - **Números y datos** → contador que sube, gráfica que se dibuja, barra de progreso (efecto *sobre-el-hombro*).
  - **Listas y pasos** → tarjetas numeradas o interruptores que se activan (efecto *interruptores*).
  - **Conceptos** → iconos animados, flechas, subrayados y círculos dibujados a mano sobre la imagen.
  - **Comparaciones** → pantalla dividida antes/después, tarjetas ✓ / ✗.
  - **Palabras clave** → tipografía cinética a pantalla completa o detrás de la persona (efecto *muro*).
  - **Ubicación, horarios o contacto** → tarjetas flotantes con mapa, reloj o icono de WhatsApp.
- Estilo: formas limpias, bordes redondeados, sombras suaves y una flotación ligera. Entradas con máscara (regla 1), encadenadas (regla 2), y salidas que se transforman en lo siguiente (regla 5).
- Herramienta: HyperFrames. Antes de construir algo a mano, busca un bloque listo en el registro (`hyperframes-registry`: transiciones, títulos, tipografía cinética, gráficas, movimientos de cámara) y adáptalo.
- En los vídeos de Adrián: colores y tipografías de `marca/MARCA.md`, y nada fuera de las zonas seguras de Instagram.
- Sin saturar: como mucho 2 elementos gráficos a la vez, y la cara siempre visible salvo en pantallas completas breves (≤ 1,5 s).

## Catálogo de efectos
Efectos guardados a partir de un vídeo de referencia. Cuando pidas `/efectos NOMBRE` (o "ponle el efecto X"), aplico ese efecto al tramo del vídeo que toque. En los vídeos de Adrián van con sus colores y tipografías de marca.

| Efecto | Qué hace | Cuándo usarlo |
|---|---|---|
| **carrusel** | Tarjetas 3D (portadas de reels o posts) giran en carrusel flotando sobre un móvil o sobre la escena, con el número de vistas en cada una. | Enseñar varios trabajos, resultados o publicaciones a la vez. |
| **sobre-el-hombro** | Aparece una tarjeta flotante encima del hombro de quien habla, con un dato que se anima: un contador que sube (0 → 1M) y una gráfica que se dibuja, o una tarjeta resumen con miniaturas. | Datos, cifras, progresos, "antes y después" en números. |
| **muro** | Detrás de la persona (recortada) se llena la pared de texto: la transcripción en serif cursiva gigante, línea a línea, con la palabra clave resaltada en una caja de color. La persona queda delante del texto. | Frases potentes, momentos de énfasis, explicar "todo lo que dices". |
| **cristal** | Paneles de cristal esmerilado (glassmorphism) flotan alrededor de la persona: número grande, fecha, barra de progreso, reproductor con onda de audio, círculo de calidad e interruptor. Entran de uno en uno. | Enseñar herramientas, procesos, agenda o "cómo trabajo". |
| **mensajes** | Notificaciones de mensajes estilo iPhone que caen una a una sobre un plano (por ejemplo, un móvil encima de la mesa), con una vibración ligera en cada una. | Preguntas de clientes, testimonios, objeciones ("¿cómo lo haces?"). |
| **interruptores** | Una lista de opciones con interruptores estilo iOS que se van activando (gris → verde) en sincronía con la narración. | Enumerar ventajas o requisitos ("un clip ✓, sin apps ✓…"). |
| **cuadrícula** | Una cuadrícula de miniaturas (reels o fotos) se monta pieza a pieza alrededor de la persona, que queda en una de las casillas, y después se despliega a pantalla completa. | Portfolio, resultados de clientes, "todo lo que he hecho". |
| **órbita** | La persona (recortada) queda en el centro y un anillo 3D de tarjetas (portadas, fotos o capturas) gira a su alrededor, inclinado unos 10–15°. Las tarjetas pasan **por delante y por detrás** de la persona, se hacen más grandes al acercarse y más pequeñas y desenfocadas al alejarse. El fondo se oscurece y se tiñe de un color (azul en la referencia; el dorado de marca en los vídeos de Adrián) para que destaquen. Entra con las tarjetas saliendo desde detrás de la persona y abriéndose en anillo; sale cerrándose hacia el centro y transformándose en la siguiente escena. | Presentar varios elementos alrededor de una idea central: servicios, resultados de clientas, publicaciones. |

### Detalles comunes de estos efectos
- **Transición entre efectos con trama de puntos:** al pasar de un efecto a otro, la imagen se convierte un instante en una trama de puntos (halftone) y se resuelve en la escena siguiente.
- **Persona recortada:** en muro, cuadrícula y órbita la persona se recorta del fondo para que los elementos pasen por detrás.
- **Elementos con profundidad:** sombra suave, bordes redondeados y un ligero movimiento de flotación constante.
- **Cierre tipo resumen:** al final, una tarjeta con el título, un botón de llamada a la acción y la cuadrícula de todos los efectos usados.

## Comprobación antes de entregar
- [ ] Todo el texto entra con máscara.
- [ ] No hay huecos quietos entre animaciones.
- [ ] La cámara acompaña a lo importante.
- [ ] No hay silencios de más de 0,35 s.
- [ ] Los cambios de escena se hacen transformando un objeto.
- [ ] Las entradas coinciden con la palabra exacta de la narración.
- [ ] Hay motion graphics cada 3–5 s, sin tapar la cara ni saturar.
