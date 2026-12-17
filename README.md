# Inglés para eventos tech

Una app gratuita y abierta para practicar inglés 30 minutos al día antes de ir a una conferencia de tecnología, como AWS re:Invent. Nació de algo que le pasa a mucha gente que empieza en tecnología: entendemos bastante, pero al hablar nos trabamos, pensamos en español, traducimos palabra por palabra y nos da miedo quedar mal en el networking, en una entrevista o incluso en un drive-thru.

No reemplaza a un profesor. Es una herramienta para quienes no pueden pagar uno por hora y quieren practicar a su ritmo, en la mañana o en la noche, desde el computador o el celular.

> Proyecto comunitario. No es un proyecto oficial de AWS ni de Amazon.

## Qué trae

| Sección | Qué hace |
|---|---|
| Inicio | Cada persona elige nivel (básico, intermedio, avanzado), minutos al día (15, 30, 45 o 60), área (cloud, desarrollo, datos e IA, negocio, otra área no tecnológica o estudiante) y lo que más le cuesta. |
| Hoy | La rutina del día dividida en calentamiento, bloque principal, práctica y cierre, con frases, gramática del mes y vocabulario de su área. |
| Conversar | Conversación hablada como modo principal: el tutor te habla en voz alta, tú respondes con tu voz y te corrige con amabilidad, explicando en español qué estuvo mal, por qué y cómo decirlo más natural. Escribir queda como apoyo opcional. Tiene role-play por situación, charla libre de cualquier tema y repaso de tus propios errores. |
| Pronunciación | Cuando respondes hablando, la app compara lo que entendió el reconocimiento de voz con lo que querías decir. Si escuchó otra palabra, te explica en español qué sonido cambiar, te deja escuchar la forma correcta y repetirla hasta que se entienda. |
| Modo solo audio | La respuesta llega como mensaje de voz, sin texto, para practicar llamadas telefónicas y drive-thru. Botones para repetir, escuchar más lento o ver el texto. |
| Frases sin miedo | Frases completas para empezar una conversación, ganar tiempo, pedir que repitan, salir del paso cuando falta una palabra, dar tu opinión, responder una entrevista y despedirte. Más consejos para el miedo escénico. |
| Mi plan | 12 meses por situaciones reales: aeropuerto, hotel, comida, registro, charlas, preguntas técnicas, workshops, networking, Expo, imprevistos y un simulacro final. |
| Progreso | Racha, minutos, errores por tipo y frases guardadas. |

## Cómo usarla

La app es un solo archivo HTML: `dist/index.html`.

- **Plan, rutina diaria, frases y progreso:** funcionan en cualquier navegador. El progreso se guarda en ese navegador.
- **Voz y micrófono:** la voz del tutor viene activada (se puede silenciar) y el botón Hablar funciona en Chrome o Edge y en la ventana principal de la app de escritorio de Claude actualizada. Donde el navegador no lo permite, la app explica cómo dictar con el sistema (Windows + H en Windows, el micrófono del teclado en el celular).
- **Conversación con correcciones, dictado y voz:** usan las funciones de Claude para páginas (artifacts de claude.ai). Para tenerlas, abre la app como artifact en tu cuenta de Claude, por ejemplo pidiéndole a Claude que publique `dist/index.html` como artifact y declare las capacidades `sample`, `dictation`, `tts`, `db` y `user`. Las conversaciones usan el plan de tu propia cuenta de Claude.
- Si alguien te comparte su artifact, necesitas entrar con tu cuenta de Claude. El botón Hablar funciona en Chrome y en la app de escritorio; en el celular puedes dictar con el micrófono del teclado.

## Skills de Claude

En `skills/` hay dos skills para usar el mismo tutor directamente en Claude (claude.ai, Claude Code o la app de escritorio), sin la app:

- `tutor-ingles-conversacion`: conversación por situación o tema libre, con correcciones amables en español, adaptada por nivel y área, con modo solo audio.
- `plan-ingles-diario`: arma la rutina del día según nivel, minutos, área y fecha de inicio, usando el contenido de `content/`.

Para instalarlas, copia cada carpeta a tu carpeta de skills (por ejemplo `~/.claude/skills/`) o súbelas como skill en claude.ai.

## Estructura

```
content/        Contenido del curso en JSON (aquí se hacen casi todos los aportes)
  modulos.json    12 módulos: situación, 4 semanas, rol del tutor y frases
  gramatica.json  Un tema de gramática por módulo y nivel, más el mapa de tiempos verbales
  areas.json      Áreas y 16 palabras de vocabulario por área
  escenas.json    Escenas clave (avión, entrevista, llamadas, drive-thru) y temas de charla libre
  frases.json     Banco de frases sin miedo y consejos
  niveles.json    Niveles, dificultades, categorías de error y sugerencias de escucha
app/template.html  Código de la app
scripts/build.mjs  Valida el contenido y arma dist/index.html
dist/index.html    App lista para usar
skills/            Skills de Claude
```

Para regenerar la app después de cambiar el contenido:

```bash
node scripts/build.mjs
```

Necesitas Node 18 o superior. No hay dependencias.

## Cómo aportar

Lee [CONTRIBUTING.md](CONTRIBUTING.md). Lo que más ayuda: frases reales que te sirvieron en un evento, escenas nuevas, vocabulario de otras áreas y correcciones del contenido.

## Licencia

- Código (`app/`, `scripts/`): [MIT](LICENSE).
- Contenido del curso y skills (`content/`, `skills/`): [CC BY 4.0](LICENSE-CONTENT.md).
