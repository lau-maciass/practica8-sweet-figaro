import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Carpeta /public del proyecto (independiente de desde dónde se ejecute el comando)
const PUBLIC_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public')

/**
 * Lista los archivos de /public al iniciar el servidor o al compilar.
 * Así la app sabe si ya existen las fotos reales (public/images/*.jpg)
 * o el logo de CUCEI (public/logo-cucei.png) y, si no, usa imágenes temporales
 * sin generar errores 404 en la consola.
 */
function listPublicFiles(dir, base = '') {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const relative = base ? `${base}/${entry.name}` : entry.name
    return entry.isDirectory()
      ? listPublicFiles(path.join(dir, entry.name), relative)
      : [relative]
  })
}

/** Reinicia el servidor de desarrollo cuando se agregan, quitan o renombran archivos en /public. */
function restartOnPublicChanges() {
  return {
    name: 'restart-on-public-changes',
    apply: 'serve',
    configureServer(server) {
      const publicDir = path.normalize(PUBLIC_DIR) + path.sep
      let timer
      const onChange = (file) => {
        if (!path.normalize(file).startsWith(publicDir)) return
        clearTimeout(timer)
        timer = setTimeout(() => {
          server.config.logger.info('Cambió /public: reiniciando para detectar las imágenes…', { timestamp: true })
          server.restart()
        }, 300)
      }
      server.watcher.on('add', onChange)
      server.watcher.on('unlink', onChange)
    },
  }
}

export default defineConfig({
  plugins: [react(), restartOnPublicChanges()],
  define: {
    __PUBLIC_FILES__: JSON.stringify(listPublicFiles(PUBLIC_DIR)),
  },
  // host/allowedHosts permiten abrir el servidor desde Replit u otra red local
  server: { host: true, port: 5173, allowedHosts: true },
  preview: { host: true, port: 4173, allowedHosts: true },
})
