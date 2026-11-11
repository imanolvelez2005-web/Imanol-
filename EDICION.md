# Estilo de edición de vídeo (obligatorio en todos los vídeos)

Estas 6 reglas se aplican a **todos** los vídeos que edite: los de Adrián Herrera Coaching, los de IA y las animaciones de historias. En los vídeos de marca se combinan con `marca/MARCA.md`; si alguna choca con una regla de marca (zonas seguras, gancho en el segundo 0, cierre), manda la de la marca.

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

## Comprobación antes de entregar
- [ ] Todo el texto entra con máscara.
- [ ] No hay huecos quietos entre animaciones.
- [ ] La cámara acompaña a lo importante.
- [ ] No hay silencios de más de 0,35 s.
- [ ] Los cambios de escena se hacen transformando un objeto.
- [ ] Las entradas coinciden con la palabra exacta de la narración.
