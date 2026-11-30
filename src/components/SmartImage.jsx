import { useState } from 'react'
import { PLACEHOLDER_IMAGE, resolveImage } from '../utils/assets'

/**
 * Imagen que usa la foto real de /public si existe, o una temporal.
 * Si la imagen falla al cargar, muestra un marcador local.
 * Las imágenes temporales llevan la etiqueta "Imagen ilustrativa".
 */
export default function SmartImage({ image, className = '', loading = 'lazy', showBadge = true }) {
  const resolved = resolveImage(image)
  const [src, setSrc] = useState(resolved.src)

  return (
    // Las fotos reales usan su propia proporción (images.js) para no recortarse
    <figure
      className={`smart-image ${resolved.aspect ? 'smart-image--fit' : ''} ${className}`}
      style={resolved.aspect ? { aspectRatio: resolved.aspect } : undefined}
    >
      <img
        src={src}
        alt={resolved.alt}
        loading={loading}
        decoding="async"
        onError={() => setSrc(PLACEHOLDER_IMAGE)}
      />
      {showBadge && resolved.isTemporary && (
        <figcaption className="smart-image__badge">Imagen ilustrativa</figcaption>
      )}
    </figure>
  )
}
