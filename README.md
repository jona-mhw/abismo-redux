# ABISMO · REDUX

Terror en primera persona a bordo del K-417 «Zarya», submarino soviético. Mar de Barents, 14 de octubre de 1989.

Eres el Dr. Thomas Hale, acústico estadounidense. Te trajeron para escuchar los golpes que salen del compartimento 7 y firmar que son ruido del casco. A las 02:52 despiertas solo, a 412 metros. A las tres, alguien golpea desde el siete.

Juega en https://jona-mhw.github.io/abismo-redux/ (con audífonos). Mobile first, three.js, 10 a 12 minutos.

## Qué cambia frente a ABISMO

| Qué | Antes | Ahora |
|---|---|---|
| Finales | Uno: corriges el informe y firmas | Dos: corriges «térmico» (La verdad) o firmas tal cual (La firma cómoda). Desde la pantalla final se vuelve a la firma para ver el otro |
| Imagen | Render directo | Postproceso: bloom, aberración cromática, onda en pantalla con cada golpe, ondulación bajo el agua, grano y etalonaje |
| Historia | Tarjetas de texto | Esquema del submarino con el 7 sellado, cinco capítulos titulados y una bitácora («lo que sé hasta ahora») en la pausa |
| Orientación | Texto y sonido | Flecha y metros bajo el objetivo y un rombo sobre el destino, visibles en todo momento (también en la inundación y la subida). Si no avanzas, aparece qué hacer |
| Introducción | Cuatro tarjetas | Línea de tiempo 1983 → hoy (1989) y Bélov presentado como el contacto que algo calla. Se salta manteniendo la pantalla apretada |
| Gestos | Solo el botón | El brazo izquierdo aparece al tocar, sujetar o girar; el cuerpo se inclina; la oreja se pega de verdad a la puerta del 7 |
| Linterna | Encandila de cerca | Se atenúa según lo que tiene delante: las notas y placas se leen |
| Sonar | Escena que se mira | Se juega: giras el hidrófono hasta centrar los golpes, tres contactos, y después se acercan. Hale los cuenta en voz alta y Bélov, por radio, pide que lo dejes |
| Exploración | Sin registro | Papeles leídos, contados al final |

## Versión «cuerpo» (24-12-2026, en prueba)

| Qué | Cómo se juega |
|---|---|
| Rodillas | El golpe de la puerta del 7 y el final de las 03:00 te botan. Te levantas respirando: mantener y soltar en lo verde, tres veces, contando como Annie |
| Nervios | Sin barra: tiembla la linterna, se cierra la vista, late la pantalla. El miedo y correr gastan aire; correr sin parar te deja sin piernas |
| Fugas | Mientras Bélov habla por radio, revientan cañerías y hay que cerrar las llaves |
| No respires | En el apagón, después de cada golpe hay un silencio en que te escuchan: aguantar el aire y no moverse. Tres errores y caes |
| Las 03:00 | Cada tercer tirón te suelta las manos: hay que soltar y volver a agarrar |

Probar en el PC: `JUGAR.cmd`. Prueba automática y muda: `node tools/bot.mjs a [torpe|lento] [movil] [desde=golpes]` (de a dos como máximo; pide playwright-core global).

## Parámetros

- `?desde=radio|golpes|puerta|tres` parte en esa escena. `?mudo` juega sin sonido.

- `?nofx` apaga el postproceso.
- `?hq` desactiva la bajada automática de calidad.

El diseño narrativo original está en [DISENO.md](DISENO.md). Las voces (`voz/*.mp3`) y los humanos (`humanos/*.glb`, MakeHuman CC0) vienen del ABISMO original; REDUX suma nueve voces propias (la introducción narrada, el sonar y la inundación), hechas con `tools/voces.mjs`.
