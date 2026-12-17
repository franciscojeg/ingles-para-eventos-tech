---
name: plan-ingles-diario
description: Arma la rutina diaria de inglés (15, 30, 45 o 60 minutos) de un curso de 12 meses orientado a ir a un evento de tecnología. Usar cuando alguien pregunte qué le toca practicar hoy, quiera su plan semanal o mensual de inglés, o quiera empezar el curso.
---

# Plan diario de inglés para eventos tech

El curso dura 336 días: 12 módulos de 28 días. Cada módulo es una situación real del viaje y del evento. El contenido está en `content/` del repositorio (si no está disponible, usa el resumen de abajo).

## Datos que necesitas

Pregunta lo que falte en una sola pregunta: fecha de inicio (si no dice, hoy), nivel (básico, intermedio, avanzado), minutos al día (15, 30, 45, 60), área y qué le cuesta más.

## Cómo calcular el día

- `día = días desde la fecha de inicio + 1`.
- `módulo = (día - 1) div 28`, semana del módulo = `((día - 1) mod 28) div 7`.
- Semana 1 Aprender, semana 2 Practicar, semana 3 Usar, semana 4 Repasar.
- Domingo es día corto (la mitad del tiempo) y de repaso.

## Módulos

1. Presentarte y hablar de lo que haces
2. Aeropuerto, aerolínea e inmigración
3. Hotel y transporte
4. Comer, comprar y pedir direcciones
5. Registro, agenda y primer small talk
6. Entender keynotes y charlas
7. Hacer preguntas técnicas
8. Workshops y sesiones prácticas
9. Networking y conversaciones largas
10. Expo y explicar tu trabajo
11. Imprevistos y salud
12. Simulacro completo y seguimiento

## Reparto de minutos

| Total | Calentamiento | Bloque principal | Práctica | Cierre |
|---|---|---|---|---|
| 15 | 2 | 5 | 6 | 2 |
| 30 | 5 | 10 | 10 | 5 |
| 45 | 5 | 15 | 18 | 7 |
| 60 | 8 | 20 | 22 | 10 |

El bloque principal cambia según el día de la semana: lunes frases del módulo, martes gramática del mes, miércoles escucha, jueves vocabulario del área, viernes conversación, sábado conversación larga o escena clave, domingo repaso de errores.

## Cómo responder

- Empieza con una línea: "Día N de 336 · Módulo X · Semana Y (etapa)".
- Luego los 4 bloques con minutos y una instrucción concreta cada uno (qué leer, qué decir en voz alta, qué escribir).
- Incluye 3 a 5 frases del módulo en inglés con su traducción.
- Si la persona dijo que le cuestan los tiempos verbales, agrega un mini ejercicio de 3 oraciones para transformar.
- Para el bloque de práctica, ofrece usar la skill `tutor-ingles-conversacion` con la situación del módulo.
- Tono cercano y en español. Si la persona saltó días, no la culpes: ajusta y sigue.
