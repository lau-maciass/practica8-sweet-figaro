/**
 * ============================================================
 *  📷 IMÁGENES — CAMBIA LAS FOTOS AQUÍ
 * ------------------------------------------------------------
 *  Para usar las fotografías reales del negocio:
 *    1. Copia las fotos en  public/images/  con el nombre de `file`
 *       (por ejemplo public/images/hero.jpg).
 *       ⚠️ En Windows revisa que no queden con doble extensión
 *       (hero.jpg.jpeg): activa "Extensiones de nombre de archivo"
 *       en el Explorador para verlo.
 *    2. Con `npm run dev` en marcha, la página se recarga sola.
 *  La app detecta el archivo automáticamente y deja de usar la
 *  imagen temporal (`fallback`) y su etiqueta "Imagen ilustrativa".
 *
 *  - `alt`:    descripción de la foto real.
 *  - `aspect`: proporción ancho / alto de la foto real, para que
 *              se muestre completa sin recortarse ni deformarse.
 *              Si cambias una foto, actualiza este valor.
 * ============================================================
 */

const unsplash = (id, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=75`

export const images = {
  hero: {
    file: 'images/hero.jpg',
    alt: 'Plato de chilaquiles con pan y frijoles frente al letrero de neón de Sweet Fígaro',
    aspect: '942 / 1600',
    fallback: unsplash('photo-1554118811-1e0d58224f24', 1400),
    fallbackAlt: 'Interior de una cafetería acogedora',
  },
  aboutMain: {
    file: 'images/local.jpg',
    alt: 'Fachada de Sweet Fígaro de noche, con su letrero de cafetería, postres, baguettes y crepas',
    aspect: '1290 / 1079',
    fallback: unsplash('photo-1501339847302-ac426a4a7cbb', 1000),
    fallbackAlt: 'Mesas y barra de una cafetería',
  },
  aboutDetail: {
    file: 'images/postres.jpg',
    alt: 'Brownies servidos en un plato de madera',
    aspect: '1290 / 1596',
    fallback: unsplash('photo-1558961363-fa8fdf82db35', 800),
    fallbackAlt: 'Galletas recién horneadas',
  },
  coffee: {
    file: 'images/cafe.jpg',
    alt: 'Bebida frappé con crema batida y la etiqueta del gato de Sweet Fígaro',
    aspect: '1286 / 1600',
    fallback: unsplash('photo-1509042239860-f550ce710b93', 800),
    fallbackAlt: 'Taza de café con arte latte',
  },
}
