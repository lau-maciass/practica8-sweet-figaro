/* global __PUBLIC_FILES__ */

// Lista de archivos de /public generada por vite.config.js
const publicFiles = new Set(typeof __PUBLIC_FILES__ !== 'undefined' ? __PUBLIC_FILES__ : [])

export const PLACEHOLDER_IMAGE = '/images/placeholder.svg'

export function hasPublicFile(file) {
  return publicFiles.has(file)
}

/**
 * Devuelve la fuente de una imagen: la foto real si existe en /public,
 * o la imagen temporal en caso contrario.
 */
export function resolveImage(image) {
  if (hasPublicFile(image.file)) {
    return { src: `/${image.file}`, alt: image.alt, aspect: image.aspect, isTemporary: false }
  }
  return { src: image.fallback, alt: image.fallbackAlt ?? image.alt, aspect: undefined, isTemporary: true }
}
