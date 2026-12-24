# Plan de implementación SEO de Cari Turismo

Fecha: 17 de diciembre de 2026. Plazos de trabajo orientativos desde el despliegue; no son plazos garantizados de posicionamiento.

Actualización posterior: el dominio correcto, robots y sitemap ya se verificaron en producción. El usuario confirmó que Search Console está implementado y solicitó indexación de las seis URL mostradas como «Descubierta: actualmente sin indexar». La falta de conexión con OpenSEO no implica ausencia de Search Console. Las mejoras de contenido y código realizadas mientras responde Cari están documentadas en `mejoras-sin-cuestionario.md`; todavía requieren despliegue.

Informe y evidencias: proyecto Cari Turismo en OpenSEO, auditoría ba853a40-0ef5-4726-9dd8-357e52494fff.
Proyecto: https://app.openseo.so/p/c46bb113-8143-4c29-b819-2af0968338c2

Informe final: https://app.openseo.so/p/c46bb113-8143-4c29-b819-2af0968338c2/reports/9a6745a2-08dc-4401-8fd1-de12947672cd

## P0 · Dominio e indexación · primera entrega

- [x] Centralizar https://www.cariturismo.com.ar en lib/metadata.ts.
- [x] Usar siteUrl en metadataBase, Open Graph, schema de home, robots y sitemap.
- [x] Validar build y TypeScript de producción.
- [x] Validar 14 URLs locales, sus canonical, sitemap de 14 URLs, robots, filtro con canonical base y 404 real.
- [x] Ejecutar ESLint sobre app, components, content y lib sin warnings.
- [x] Desplegar la corrección del dominio: se comprobó el host definitivo en canonical de home y catálogo, robots y sitemap públicos durante la revisión posterior.
- [ ] Confirmar HTTPS y www finales en home y rutas profundas, con una redirección permanente por variante cuando sea posible. Las variantes raíz HTTP/www ya llegan al host preferido; falta documentar códigos y rutas profundas tras desplegar.
- [x] Implementar Search Console. Confirmado por el usuario; también informó solicitudes de indexación para las seis URL de su captura.
- [ ] Confirmar el estado del sitemap enviado en Search Console y revisar la inspección de las páginas importantes. No hay lectura directa de esos informes en esta sesión.
- [ ] Comprobar canonical declarada y elegida por Google. Repetir inspección después del nuevo rastreo.

Aceptación: 14 URLs del sitemap con respuesta 200, canonical al host definitivo, cero referencias al .com en HTML/JSON-LD/robots/sitemap, y propiedad correcta de GSC. No se necesita controlar el dominio .com para corregir las declaraciones propias.

## P1 · Páginas comerciales, experiencia móvil y medición · semanas 1–2

### Catálogo y home

- [x] Mantener un único H1 semántico de la home en ambas vistas. Implementado como título accesible con el mismo texto del mensaje visual, cuyas copias responsive quedan fuera de la lectura asistida.
- [x] Mantener el título principal del catálogo como H1: «Excursiones en Carlos Paz y las sierras de Córdoba».
- [x] Sustituir la meta description del catálogo: «Compará excursiones desde Carlos Paz, paseos por el lago y salidas a las sierras. Consultá recorridos, traslados y disponibilidad por WhatsApp.»
- [ ] Agregar un resumen útil para elegir: duración, punto de salida, retiro por hotel, nivel de caminata y qué incluye cada opción.
- [x] Preparar una comparación de las 12 experiencias con destino, duración o franja horaria y enlaces a las fichas, usando el contenido existente. Falta desplegar; los detalles operativos adicionales dependen del cuestionario.
- [ ] Mantener filtros funcionales con canonical a /excursiones; no indexar combinaciones vacías como páginas de destino. Evaluar noindex solo cuando GSC muestre que hace falta; no bloquearlas en robots si Google necesita leer sus etiquetas.
- [x] Revisar enlaces a fichas, regresar al catálogo y relacionados. Se mantienen los slugs y se agregan breadcrumbs visibles en catálogo y fichas.

### Primera ficha: Bar de Hielo

- [ ] Confirmar operador, lugar y combinación Mundo Irreal; distinguir la experiencia vendida por Cari de otras con nombre parecido.
- [ ] Publicar duración total y tiempo bajo cero, ubicación real, franjas de atención vigentes, edad o restricciones, vestuario, bebidas, traslado opcional y accesibilidad confirmada.
- [ ] Informar precio vigente y fecha si el negocio puede mantenerlos; en caso contrario, explicar qué datos necesita para cotizar, cómo reservar y qué incluye el importe.
- [ ] Incluir cancelaciones, reprogramación y menores con condiciones aprobadas por Cari, sin copiar políticas de competidores.
- [ ] Mantener CTA contextual a WhatsApp y enlazar desde catálogo, home y futuros contenidos pertinentes.
- [ ] Registrar antes/después en GSC para la URL y consultas de Bar de Hielo. Demanda nacional estimada: 1.300 para la consulta principal; no sumar variantes cercanas.

### Móvil y accesibilidad

- [x] Probar y aplicar calidad 75 en hero frente a 96. A 640 px se midieron 17.280 bytes frente a 40.721, una reducción local del 58 %, y se revisó la apariencia en móvil/escritorio.
- [ ] Evitar descargas redundantes entre variantes responsive del hero y continuar la revisión de sizes.
- [x] Diferir Instagram hasta la cercanía del viewport, conservando enlaces de respaldo y botón de carga manual. Los iframes reciben títulos accesibles. Probado con proveedor simulado; falta contraste con el proveedor real tras desplegar.
- [ ] Reducir repetición de artículos e imágenes en galerías y ocultar copias decorativas a tecnologías de asistencia. El crawler contó 184 imágenes en la home; no equivale a 184 descargas.
- [ ] Corregir contraste de CTA/labels, atributos ARIA prohibidos y nombres accesibles de tarjetas señalados por Lighthouse.
- [ ] Repetir Lighthouse móvil después de esos cambios, comparando mismas condiciones. Objetivo de LCP: menos de 2,5 s; CLS menor de 0,1 e INP de campo menor de 200 ms cuando haya muestra.

### Medición

- [ ] Conectar GA4 al proyecto correcto y configurar un evento whatsapp_click con page_path, excursion_slug y cta_location.
- [ ] No enviar nombre, teléfono del visitante ni contenido del mensaje a Analytics.
- [ ] Validar llegada del evento con depuración; un clic hacia WhatsApp mide intención, no una conversación recibida.
- [ ] Registrar consultas calificadas y reservas confirmadas en un proceso comercial separado; conservar fuente cuando sea verificable.
- [ ] Crear línea de base semanal: clics e impresiones no marcarios, páginas visibles, consultas y reservas. Registrar fecha de despliegue y temporada.

Aceptación: una H1 por página en DOM, descripción para viajeros, información comercial confirmada y evento recibido sin duplicaciones. No declarar seguimiento operativo hasta verificarlo.

## P1 local · Google Business Profile · semanas 1–4

- [ ] Revisar horarios: la ficha devuelve atención 24/7; conservarla únicamente si corresponde al servicio real.
- [ ] Confirmar área de servicio y existencia de local visitable. La ficha no devuelve domicilio público; no inventar uno ni obligar a publicarlo.
- [ ] Mantener nombre comercial y categoría principal reales. «Agencia de viajes» coincide con competidores; añadir categorías solo si describen servicios efectivos y están disponibles.
- [ ] Ordenar servicios por excursiones, paseos lacustres, grupos y traslados; enlazar páginas pertinentes cuando la función lo permita.
- [ ] Corregir errores de espaciado en descripción de ficha y mantener teléfono, web y perfiles sociales coherentes.
- [ ] Pedir reseñas a clientes reales después del servicio, sin incentivos ni selección por satisfacción; responder con contexto útil.
- [ ] Publicar fotos propias recientes de salidas y equipo con autorización, y enlazar desde la web a la ficha identificada.
- [ ] Medir visibilidad local en coordenadas consistentes. Si se necesita cobertura por barrio, presupuestar antes una cuadrícula; no hay una cuadrícula ejecutada en esta auditoría.

Referencia observada: Cari 4,9/19 reseñas; Excursiones Carlos Paz 4,9/603; Fra Noi 4,8/366. Cari no aparece entre las 10 fichas devueltas en el único punto consultado. No implica ausencia en toda la ciudad ni demuestra que las reseñas sean la única causa.

## P2 · Datos estructurados y contenido local · semanas 3–6

- [x] Unificar entidad como TravelAgency con @id estable, url, teléfono público, logo, sameAs y área de servicio conocida. El footer muestra el mismo número y enlaza a la ficha de Google.
- [x] Usar BreadcrumbList en catálogo/detalles con navegación visible equivalente.
- [x] Corregir la estructura de TouristTrip.itinerary: ItemList con ListItem ordenados y etapas existentes. No se presentan títulos narrativos como lugares físicos; queda pendiente completar destinos específicos y validar externamente.
- [ ] Validar vocabulario con Schema.org y funcionalidades compatibles con Rich Results Test. No prometer estrellas ni resultados enriquecidos por tener schema.
- [ ] Verificar fuente de +500 excursiones, +1.500 turistas, +5 años y testimonios antes de mantener esas afirmaciones o marcarlas como reseñas. La puntuación 4,9 sí coincide con la ficha consultada, pero la web no identifica su fuente.
- [ ] Completar La Cumbrecita: exclusiones, almuerzo, entradas, tiempo de caminata, retiro y políticas reales. Después abordar City Tour Lacustre y Valle de Punilla según consultas y disponibilidad.
- [ ] Publicar una guía /guias/que-hacer-en-carlos-paz con aportes propios: itinerarios por tiempo disponible, mapa de transporte, alternativas gratis/pagas y lluvia, fecha de revisión y responsable local.
- [ ] Enlazar guía → fichas pertinentes → catálogo; desde fichas enlazar consejos útiles y otras salidas compatibles. Mantener páginas importantes a dos clics cuando sea posible.
- [ ] Crear /nosotros y /contacto con equipo real y canales verificables; revisar privacidad y condiciones de contratación con el negocio.

Mapa editorial propuesto: / para marca y propuesta local; /excursiones para comparación general; /excursiones/{slug} para cada experiencia; /guias/{slug} para resolver preguntas previas a reservar. Mantener /excursiones/traslados-especiales; no moverla sin evidencia y redirecciones.

La guía tiene 1.900 búsquedas mensuales nacionales estimadas, pero requiere una pieza nueva y responde a intención más amplia. Por eso sigue a las fichas comerciales ya existentes. No crear páginas repetidas para cada barrio ni producir un catálogo masivo de textos similares.

## P2 · Autoridad y seguimiento · semanas 4–12

- [ ] Revisar elegibilidad para directorios turísticos oficiales y organizaciones locales; preparar solicitudes con datos reales.
- [ ] Preparar colaboraciones útiles con alojamientos, operadores y medios locales. Cualquier envío a terceros queda pendiente de instrucción explícita del usuario.
- [ ] Revisar enlaces existentes con GSC; el proveedor consultado no registra datos suficientes para cuantificar backlinks.
- [ ] Revisar semanalmente consultas y páginas de entrada; a los 28 días comparar periodos equivalentes y separar búsquedas de marca.
- [ ] Ampliar contenidos solo donde haya preguntas reales, disponibilidad comercial y un aporte local que no cubran los resultados actuales.

## Límites de la línea de base

Se rastrearon 30 URLs: 14 principales y 16 variantes de filtros. El límite dejó 11 URLs de filtros pendientes; no equivale a 11 excursiones sin revisar. Lighthouse corrió 14 pruebas: 7 páginas en dos dispositivos. Son mediciones de laboratorio, no datos de campo. No están conectados GSC ni GA4 para Cari. No hay medición de reservas o conversaciones, inspección de indexación por Google, evaluación completa de reseñas ni cobertura geográfica en cuadrícula. Los datos históricos del proveedor y un único muestreo de SERP no establecen una tendencia.

Validación realizada del cambio de dominio: npm run build correcto; ESLint de código de aplicación sin warnings. npm run lint finaliza sin errores y con 149 warnings en snippets de las skills recién instaladas, fuera de la aplicación.

## Avance local posterior a la auditoría

Se implementaron los H1, descripción y texto funcional del catálogo, breadcrumbs de catálogo y las 12 fichas, y serialización segura de JSON-LD. La entidad compartida usa TravelAgency con un @id estable, teléfono del mismo origen que WhatsApp, perfil de Instagram y ficha de Google; se usa área de servicio sin inventar domicilio ni horarios. WebSite identifica la marca y las fichas referencian la misma entidad.

Los itinerarios se representan como ItemList ordenada con las etapas ya publicadas, sin etiquetar títulos narrativos como lugares físicos. Falta la validación externa y completar destinos exactos con Cari. El contenido comercial, tarifas, políticas, métricas de confianza y testimonios quedan pendientes del cuestionario.

Se redujo de 96 a 75 la calidad solicitada para el hero, se diferenciaron copias decorativas de la galería para lectores de pantalla y se corrigieron ARIA de estrellas y nombres de tarjetas. Se oscurecieron el CTA de WhatsApp y textos secundarios para mejorar contraste; la paleta principal de marca se conserva. No se afirma una mejora de Core Web Vitals hasta repetir mediciones comparables.

La configuración de ESLint ahora excluye las carpetas de skills: npm run lint valida la aplicación sin los avisos de snippets externos. Se agregó scripts/verify-seo.mjs para verificar las 14 páginas, H1, canonical, identidad, breadcrumbs, itinerarios, filtros, sitemap y 404. Las capturas de móvil y escritorio no muestran desbordes en las vistas revisadas; la carga diferida y títulos de Instagram se comprobaron con un script externo simulado.

Validación final de esta etapa: npm run build y npm run lint sin errores; node scripts/verify-seo.mjs contra el servidor de producción local pasó las 14 páginas. No se ejecutó una nueva auditoría de Lighthouse remota porque los cambios aún no están publicados.

Cuestionario para Cari: docs/seo/cuestionario-cari.md y versión editable .docx; 133 espacios de respuesta y 12 experiencias. Se validaron estructura y enlaces del Word; la previsualización de páginas quedó pendiente porque este entorno no tiene LibreOffice.

Estos cambios están en el repositorio local y todavía requieren despliegue. No se configuraron Analytics sin ID ni se cambiaron la ficha de Google o las condiciones del negocio.
