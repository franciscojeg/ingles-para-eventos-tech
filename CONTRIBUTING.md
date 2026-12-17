# Cómo aportar

Gracias por sumarte. Este proyecto existe para que más personas de Latinoamérica lleguen a eventos de tecnología con confianza para hablar en inglés.

## Aportes de contenido (no necesitas programar)

Casi todo está en `content/*.json`. Cada frase es un par `["inglés", "español"]`.

- **Frases nuevas:** agrégalas en `frases.json` (banco de frases) o en el módulo que corresponda en `modulos.json`. Usa `___` para los espacios que cada persona completa con sus datos.
- **Escenas nuevas:** agrega un objeto en `EXTRA` de `escenas.json` con `t` (título en español) y `role` (en inglés, describe a quién interpreta el tutor y qué pregunta). Agrega `"audio": 1` si es una situación sin ver a la otra persona, como una llamada.
- **Áreas nuevas:** agrega la clave en `AREAS` y exactamente 16 palabras en `VOC` dentro de `areas.json`.
- **Gramática:** cada nivel en `gramatica.json` debe tener un tema por módulo, en el mismo orden.

Criterios:

1. Frases que se usan de verdad, cortas y naturales. Si dudas, pregunta en el pull request.
2. Explicaciones en español neutro latinoamericano.
3. Nada de datos personales, nombres reales de personas, correos ni teléfonos.
4. Sin contenido ofensivo ni estereotipos.

## Aportes de código

- El código vive en `app/template.html`. Mantén todo en un solo archivo, sin dependencias nuevas, en JavaScript simple.
- Todo texto que venga de Claude o de la persona se muestra como texto, nunca como HTML.
- Antes de abrir el pull request, ejecuta `node scripts/build.mjs`. Si el contenido tiene errores, el script te dice cuáles.
- Sube también el `dist/index.html` regenerado.

## Proceso

1. Haz un fork y crea una rama.
2. Haz tu cambio y ejecuta `node scripts/build.mjs`.
3. Abre un pull request explicando qué agregaste y por qué ayuda.

Al aportar aceptas que tu código se publique bajo MIT y tu contenido bajo CC BY 4.0.
