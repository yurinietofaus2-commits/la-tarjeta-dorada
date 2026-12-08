# La tarjeta dorada ✉️

Gymkhana por los 7 micromurales de **Callejearte** (Conse Art) en Casas Altas.
Los niños y animales de los murales son los guardianes de una tarjeta dorada rota en 7 pedazos.
El nombre del tren **no aparece hasta la pantalla final**, donde se revela el billete:
una noche en el vagón de lujo del Orient Express.

## Publicarlo en GitHub Pages (5 minutos)

1. Crea un repositorio en GitHub con un nombre que no destripe nada (por ejemplo `la-tarjeta-dorada`).
2. **Add file → Upload files** y arrastra todo el contenido de esta carpeta
   (`index.html`, `sw.js`, `manifest.webmanifest`, `README.md` y las carpetas `css`, `js` e `img`). **Commit changes**.
3. **Settings → Pages** → *Deploy from a branch* → rama `main`, carpeta `/ (root)` → **Save**.
4. En 1-2 minutos estará en `https://TU-USUARIO.github.io/la-tarjeta-dorada/`.

> Si el repositorio es público, cualquiera puede leer el código (incluidas las respuestas y la sorpresa final).
> Natalia no lo verá a menos que se ponga a curiosear el código fuente desde el móvil.

## Cambiar textos, respuestas u orden

Todo está en **`js/estaciones.js`**. Para cambiar el orden, mueve los bloques `{ ... }` de `PARADAS`
(cada uno lleva su letra; las 7 juntas siempre forman EXPRESS). El orden actual es el más corto; si lo cambias, revisa las frases finales de cada revelación, que enlazan con el siguiente guardián.

## Chuleta del organizador

Orden optimizado (≈1 km en línea recta, acaba a unos pasos del vagón):

| # | Guardián (mural) | Dónde | Respuesta | Letra |
|---|------------------|-------|-----------|-------|
| 1 | Hollín (la bici de las cruces) | Zona de las cruces, al norte | Gato | P |
| 2 | Carbonilla (el gato del mirador) | A ~50 m de las bicis | Banco | X |
| 3 | Mateo (el columpio de Amargura) | C. de Amargura, 22A | Vacío o roto | E |
| 4 | Tomás (la regadera del Tornajo) | C. Barraca, 4 | Barraca | R |
| 5 | Lucía (la carretilla del refugio) | Refugio de la Guerra Civil, C. Hondiguero | CA-30 | S |
| 6 | Las palomas del horno | Centro de Interpretación del Pan, C. Molino, 7 | 5 | S |
| 7 | Pablo (el pescador de la ventana) | C. Lavadero, junto al lavadero de La Poza | Caña | E |
| — | Enigma final | | EXPRESS (u ORIENT EXPRESS) | |

Pinceladas escondidas en la historia: reloj de bolsillo, maletas con etiquetas, silbido, vapor, luces en fila,
«de donde se pone el sol a donde sale» (Oriente), Carbonilla y Hollín (carbón de locomotora), el botón con la W
(Wagons-Lits), el traqueteo que te mece de noche y el «hotel que se podía mover».

El botón **Ir al andén** (bajo el billete) abre la ubicación del vagón en Google Maps. Para afinar el punto exacto, cambia `enlaceAnden` en `js/estaciones.js`.

## Atajos para probar (solo tú)

- `?parada=4` salta a la parada 4 · `?final` muestra el billete · `?reset` borra el progreso
  (hazlo **antes** de dárselo si lo has probado en su móvil).

El progreso se guarda en el móvil y, una vez abierta con cobertura, la web funciona sin conexión.
Ilustraciones generadas con Gemini.
