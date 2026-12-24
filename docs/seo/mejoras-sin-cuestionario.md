# Mejoras SEO mientras Cari completa el cuestionario

Estado: implementadas y validadas localmente en producción. Pendientes de desplegar. No se modificaron URLs ni se solicitaron nuevas indexaciones.

## Contenido y navegación

- Reemplazado el texto sobre el documento comercial y la fuente tipada del catálogo por orientación para elegir y consultar una excursión.
- Retirados mensajes de implementación de los visuales, etiquetas «CTA Final» y «Highlight», referencias a la galería editorial y términos «pickup» y «full day» en los pasajes identificados.
- Los visuales de referencia se identifican como ilustraciones; no se presentan como nuevas fotografías del servicio.
- Revisadas las 12 descripciones SEO de las fichas: lenguaje local, destinos concretos y consulta de disponibilidad, sin agregar tarifas, restricciones ni condiciones nuevas.
- FAQ de la home más clara y prudente: no promete salidas diarias ni reprogramaciones automáticas. El JSON-LD de FAQ sigue usando la misma fuente que el texto visible.
- Agregada una comparación de las 12 experiencias en el catálogo general con destinos, duración o franjas horarias existentes y enlaces directos. Se muestra en la vista sin filtros. Se aclara que los horarios son orientativos.
- Enlaces de tarjetas con nombres accesibles que identifican la excursión. El footer enlaza directamente a la ficha de traslados.

## Semántica y señales técnicas

- Un solo título semántico por tarjeta del catálogo; copias visuales responsive pasan a párrafos decorativos. Las fichas del catálogo quedan al mismo nivel H2.
- Retirado un encabezado repetido en las capas visuales de las tarjetas de galería de escritorio de las fichas.
- ItemList del catálogo representa las experiencias visibles de cada combinación de filtros, incluidas listas vacías. La canonical de filtros conserva `/excursiones`; siguen permitidos para rastreo.
- Eliminadas las fechas de modificación generadas con cada build del sitemap. No existe todavía una fuente fiable de fechas por cambio de contenido. También se omiten las pistas opcionales de frecuencia y prioridad.
- Las rutas inexistentes ejecutan `notFound()` también al resolver metadata y no reciben una canonical falsa al catálogo.
- Desactivada la precarga de navegación de los enlaces de filtros. La primera tarjeta bajo el hero carga su imagen sin prioridad anticipada; el hero mantiene su prioridad. No se agregaron dependencias ni componentes cliente.

Referencia para el sitemap: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap?hl=es

Referencia para la precarga de enlaces: https://nextjs.org/docs/app/api-reference/components/link

## Validaciones realizadas

- `npm run build`: correcto, incluido TypeScript. Requirió red para descargar las fuentes configuradas con `next/font/google`.
- `npm run lint -- app components content lib scripts/verify-seo.mjs --max-warnings=0`: correcto.
- `npm run verify:seo -- http://localhost:3100`: correcto sobre un servidor de producción local. Revisa 14 páginas canónicas y 27 combinaciones de filtros, 41 URL en total.
- El control comprueba H1 y título renderizados desde servidor, descripciones únicas, ausencia de los textos internos identificados y de bloqueos explícitos, canonicals, metadata social, entidad, breadcrumbs, itinerarios, correspondencia entre ItemList y enlaces del listado, sitemap y 404 con noindex.
- Navegador a 390 y 1440 px: comparación con 12 filas, sin desborde horizontal ni errores de JavaScript. Filtro de atracciones funcional; estado accesible actualizado y comparación oculta en la vista filtrada. Revisión visual de las capturas de ambas anchuras.
- `git diff --check`: sin errores de espacios.

## Pendientes y límites

- Publicar esta entrega y repetir el control contra el dominio público. Pasar las comprobaciones locales no significa que Google ya haya rastreado o indexado estos cambios.
- Revisar semanalmente las seis URL de la captura en Search Console. El usuario ya solicitó indexación: catálogo, 7 Cascadas, Aerosilla, Altas Cumbres, Los Molinos y traslados. No hay evidencia para atribuir su estado a una penalización.
- Confirmar mediante Cari tarifas, operadores, inclusiones, condiciones, accesibilidad y fechas vigentes. La comparación reutiliza lo publicado; no sustituye esa validación comercial.
- Validar cifras de trayectoria, testimonios, beneficios y tiempos de respuesta aún presentes en otras secciones antes de reforzarlos o utilizarlos como prueba de confianza.
- Adaptar la voz final a sus respuestas. Los cambios actuales priorizan claridad y no intentan imitar una voz personal todavía no documentada.
- No se implementó GA4 ni medición de WhatsApp: faltan la propiedad y la definición de medición. Search Console sí está implementado, según confirmó el usuario.
- No se hizo un despliegue, una auditoría de Core Web Vitals de campo ni una validación de resultados enriquecidos de Google.
