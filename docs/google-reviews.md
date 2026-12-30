# Reseñas de Google

La home muestra las 19 reseñas entregadas por Cari en texto y el resumen de la captura: 4,9/5 y 19 opiniones. Es una carga editorial, no una sincronización con Google. Editar los textos y el resumen en `content/testimonials.ts` cuando cambien. Las valoraciones individuales fueron confirmadas por Cari: Sabrina Rodriges dejó 4 estrellas y las otras 18 reseñas tienen 5. No se inventaron fechas a partir de referencias relativas. Tres textos llegaron cortados y están identificados como fragmentos.

El enlace «Ver reseñas» abre la ficha de reseñas proporcionada por Cari. No se añadieron datos estructurados `Review` / `AggregateRating` para buscar estrellas en resultados orgánicos del propio negocio.

## Sincronización futura

Para obtener todas las reseñas automáticamente mediante Business Profile se necesita una ubicación verificada, acceso aprobado al proyecto de Google y autorización OAuth de una cuenta administradora. Un enlace público no concede ese acceso. Referencia: https://developers.google.com/my-business/reference/rest/v4/accounts.locations.reviews/list

No guardar credenciales en el cliente. Al conectar una cuenta, resolver lectura, paginación, actualización y los requisitos de almacenamiento de Google en servidor. La implementación actual no realiza llamadas externas ni añade widgets o dependencias.

## Carrusel

`GoogleReviewsSection` mantiene el contenido en servidor. `ReviewsCarousel` carga GSAP de forma dinámica y anima únicamente `transform`, a 32 px/s en mobile y 40 px/s en desktop. El carrusel ocupa todo el ancho disponible, sin padding lateral, con una máscara de desvanecimiento en ambos extremos. El segundo grupo es una copia visual oculta a tecnologías de asistencia y sin elementos interactivos. Se pausa únicamente fuera de pantalla y al ocultar la pestaña; el hover, el clic y el foco no detienen el movimiento. No hay controles visibles ni leyenda inferior. El carrusel automático no tiene navegación manual ni swipe táctil. Cada tarjeta muestra las estrellas individuales en lugar del badge de Google. Con movimiento reducido o sin JavaScript, las reseñas se recorren mediante scroll horizontal nativo.
