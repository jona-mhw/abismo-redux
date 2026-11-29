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
| Orientación | Texto y sonido | Además, flecha y metros hasta el objetivo |
| Exploración | Sin registro | Papeles leídos, contados al final |

## Parámetros

- `?nofx` apaga el postproceso.
- `?hq` desactiva la bajada automática de calidad.

El diseño narrativo original está en [DISENO.md](DISENO.md). Las voces (`voz/*.mp3`) y los humanos (`humanos/*.glb`, MakeHuman CC0) vienen del ABISMO original.
