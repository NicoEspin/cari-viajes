# Revisión de H1 y titles

Fecha: 18 de diciembre de 2026.

## Diagnóstico del aviso

Las 17 URLs del informe comparten `app/excursiones/page.tsx` y
`components/excursions/ExcursionsIndexPage.tsx`. El contenido vive en el
repositorio, en `content/excursions.ts`; estas páginas no dependen de un CMS.

Antes de cambiar el código, se consultaron las 17 URLs públicas con un
User-Agent de Googlebot. Todas respondieron HTTP 200 y contenían exactamente
un H1 en el HTML del servidor: «Excursiones desde Carlos Paz, a tu ritmo.».
El listado también se comprobó con un cliente normal. Se excluyeron los
scripts de los recuentos para no confundir el payload de React con HTML real.

Por tanto, el aviso de H1 ausente no se reproduce actualmente. No se puede
atribuir a una causa original demostrada ni afirmar que esta entrega haya
resuelto un fallo reproducible. Corresponde repetir el rastreo del auditor
tras desplegar y contrastar su respuesta HTTP si persiste el aviso.

## Criterio de optimización

Se consultaron métricas de OpenSEO para Argentina, idioma español, sobre 15
consultas. Algunos volúmenes mensuales estimados devueltos fueron:

| Consulta | Búsquedas mensuales estimadas |
| --- | ---: |
| aerosilla carlos paz | 5.400 |
| 7 cascadas la falda | 1.900 |
| que hacer en carlos paz | 1.900 |
| bar de hielo carlos paz | 1.300 |
| excursiones carlos paz | 590 |
| cascada escondida cordoba | 210 |
| city tour carlos paz | 170 |
| excursiones en carlos paz | 170 |
| dique los molinos villa general belgrano | 70 |
| excursion valle de punilla | 10 |

Son estimaciones de mercado, no tráfico del sitio ni garantías de ranking.
No deben sumarse variantes cercanas como si fueran audiencias independientes.
Cinco consultas no devolvieron volumen medible; eso no demuestra ausencia de
demanda. Search Console no está conectado al proyecto, por lo que no se
pudieron usar consultas, impresiones o CTR propios.

Fuente: [proyecto Cari Turismo en OpenSEO](https://app.openseo.so/p/c46bb113-8143-4c29-b819-2af0968338c2).

La home presenta la marca y su oferta general; el listado describe la búsqueda
comercial de excursiones y cada ficha concreta destino o actividad con su
ubicación o salida real. No se agregaron promesas de precio, horarios o
disponibilidad sin respaldo.

## Mapa final de páginas canónicas

Las rutas de fichas de esta tabla dependen de `/excursiones/`.

| Ruta | H1 | Title |
| --- | --- | --- |
| `/` | Excursiones en Carlos Paz con Cari Turismo | Cari Turismo · Excursiones y paseos en Carlos Paz |
| `/excursiones` | Excursiones en Carlos Paz y las sierras de Córdoba | Excursiones en Carlos Paz · Paseos y salidas a las sierras |
| `city-tour-lacustre` | City Tour Lacustre en Carlos Paz | City Tour Lacustre en Carlos Paz · Paseo por el lago |
| `bar-de-hielo` | Bar de Hielo en Carlos Paz: Mundo Irreal | Bar de Hielo Carlos Paz · Visita Mundo Irreal |
| `aerosilla` | Aerosilla en Carlos Paz | Aerosilla Carlos Paz · Paseo y vistas panorámicas |
| `city-bus-turistico-grupos` | City tour en Carlos Paz para grupos | City tour Carlos Paz para grupos · Recorrido guiado |
| `valle-de-punilla` | Excursión al Valle de Punilla desde Carlos Paz | Excursión al Valle de Punilla desde Carlos Paz |
| `tren-de-las-sierras` | Tren de las Sierras desde Carlos Paz | Tren de las Sierras desde Carlos Paz · Excursión |
| `dique-los-molinos-villa-general-belgrano` | Dique Los Molinos y Villa General Belgrano desde Carlos Paz | Dique Los Molinos y Villa General Belgrano desde Carlos Paz |
| `la-cumbrecita-villa-general-belgrano` | La Cumbrecita y Villa General Belgrano desde Carlos Paz | La Cumbrecita desde Carlos Paz con Villa General Belgrano |
| `7-cascadas` | 7 Cascadas en La Falda: excursión desde Carlos Paz | 7 Cascadas La Falda · Excursión desde Carlos Paz |
| `altas-cumbres-tuneles` | Altas Cumbres y Los Túneles desde Carlos Paz | Altas Cumbres y Los Túneles · Excursión desde Carlos Paz |
| `cascada-escondida` | Cascada Escondida en Córdoba: Altas Cumbres | Cascada Escondida Córdoba · Excursión desde Carlos Paz |
| `traslados-especiales` | Traslados especiales en Carlos Paz | Traslados en Carlos Paz · Servicio a medida para grupos |

En la tabla, «·» representa el separador `|` del title real.

Los H1 de fichas se editan con `seoHeading` en `content/excursions.ts`,
independientemente del nombre corto usado en tarjetas. La plantilla compartida
los renderiza desde el servidor. Se ajustó el tamaño del título de ficha para
acomodar los textos más descriptivos. La home conserva su H1 accesible y su
composición visual existente. Sus metadatos ahora usan el mismo constructor
que las otras páginas, manteniendo alineados title, Open Graph y Twitter.

Las variantes de filtros conservan el H1 y title del listado y canonical a
`/excursiones`: son vistas del mismo catálogo, no páginas de destino SEO
independientes. El encabezado se mantiene incluso si no hay resultados.

## Validación

- `npm run build`: correcto, incluye comprobación TypeScript. Requirió acceso
  a Google Fonts, usado por la configuración existente de `next/font`.
- `npm run lint`: correcto.
- `npm run verify:seo -- http://127.0.0.1:3100`: correcto contra `next start`
  del build de producción.
- 14 páginas canónicas y 27 combinaciones de filtros: 41 URLs HTTP 200,
  incluidas las 17 reportadas y combinaciones sin resultados.
- Un H1 y un title en el HTML del servidor por URL, texto esperado, sin
  depender de ejecutar JavaScript; unicidad entre las páginas canónicas.
- Titles sociales, canonicals, breadcrumbs, entidad compartida, itinerarios,
  sitemap, robots y HTTP 404 para ficha inexistente: correctos.

Para repetir: ejecutar `npm run build`, `npm run start -- --port 3100` y,
desde otra terminal, `npm run verify:seo -- http://127.0.0.1:3100`.

## Pendiente externo

Esta entrega modifica y valida el repositorio; no despliega a producción.
Después del despliegue, repetir el rastreo de la auditoría y conectar Search
Console para revisar consultas reales, indexación y evolución de CTR. No se
realizó una inspección visual de navegador en esta tarea; la validación de
encabezados se hizo sobre las respuestas HTML del servidor de producción local.
