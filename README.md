# Sweet Fígaro · Sitio web

Sitio web de **Sweet Fígaro**, cafetería y postrería en Guadalajara, Jalisco. Está hecho con **React + Vite** y se puede desplegar en **Vercel**.

> Práctica universitaria: *Desarrollo de aplicaciones web en la nube y móviles*. Profesor: Mtro. Zeus Cobián. Alumno: Laura Mariana Macias Garcia.

## Funcionalidades

- Encabezado fijo con menú responsivo (menú tipo hamburguesa en móvil) y resaltado de la sección activa.
- Hero, presentación del negocio, menú/servicios, calificación de Google Maps, ubicación con mapa embebido, horarios (con el día de hoy resaltado) y contacto.
- Enlaces reales: llamada (`tel:`), Instagram, abrir en Google Maps y “Cómo llegar”.
- Formulario de contacto con validación (campos obligatorios, formato de correo y teléfono opcional) y envío real mediante **Formspree**.
- Pie de página académico con calendario mensual (día actual resaltado y navegación entre meses) y un espacio para el logo de CUCEI.
- Animaciones suaves al desplazarse, que se desactivan si el sistema pide reducir el movimiento.

## Requisitos

- Node.js 18 o superior (probado con Node 24)
- npm

## Instalación y ejecución

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # compilación de producción en /dist
npm run preview   # vista previa de la compilación
```

En **Replit** basta con importar el repositorio y presionar **Run**: el archivo `.replit` ejecuta `npm run dev`.

## Estructura

```
public/
  favicon.svg
  logo-cucei.png        ← (agregar) logo de CUCEI
  images/               ← fotos reales del negocio (ver LEEME.txt)
src/
  data/business.js      ← TODOS los datos del negocio (textos, horarios, contacto)
  data/images.js        ← configuración de imágenes
  components/           ← Header, Hero, About, Services, Location, Schedule,
                          Contact, ContactForm, Footer, MonthCalendar…
  hooks/                ← efectos de scroll
  styles/global.css     ← paleta de colores, tipografía y botones
```

## Personalización

### Cambiar textos, horarios o contacto
Edita `src/data/business.js`. Los componentes leen todo desde ahí.

### Cambiar las imágenes
Mientras no haya fotos reales, la página usa imágenes temporales de Unsplash con la etiqueta **“Imagen ilustrativa”**. Para usar las fotos del negocio:

1. Copia las fotos en `public/images/` con estos nombres: `hero.jpg`, `local.jpg`, `postres.jpg`, `cafe.jpg`.
   En Windows, activa **Vista → Mostrar → Extensiones de nombre de archivo** para asegurarte de que no queden como `hero.jpg.jpeg`.
2. Si `npm run dev` está en marcha, el servidor se reinicia solo al detectar los archivos nuevos.

La página detecta los archivos sola y quita la etiqueta. En `src/data/images.js` puedes cambiar los nombres, el texto alternativo (`alt`) y la proporción de cada foto (`aspect`, ancho / alto), que evita que se recorte. Si reemplazas una foto por otra de distinta forma, actualiza su `aspect`.

### Logo de CUCEI
Coloca el archivo en `public/logo-cucei.png` y reinicia el servidor. Mientras no exista, el pie de página muestra un espacio reservado.

## Configurar el formulario (Formspree)

El formulario **no simula envíos**. Sin configurar, valida los datos y avisa que el envío está pendiente.

1. Crea una cuenta gratuita en [formspree.io](https://formspree.io) y un formulario nuevo.
2. Copia la URL del formulario (formato `https://formspree.io/f/xxxxxxxx`).
3. Para desarrollo local, copia `.env.example` como `.env` y pega la URL:
   ```
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
   ```
4. En Vercel: **Settings → Environment Variables**, agrega `VITE_FORMSPREE_ENDPOINT` y vuelve a desplegar.

Los mensajes llegarán al correo con el que registraste el formulario en Formspree.

## Publicar en GitHub

```bash
git init
git add .
git commit -m "Sitio web Sweet Fígaro"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/sweet-figaro.git
git push -u origin main
```

## Desplegar en Vercel

1. Entra a [vercel.com](https://vercel.com) e inicia sesión con GitHub.
2. **Add New → Project** e importa el repositorio.
3. Vercel detecta **Vite** solo (Build: `npm run build`, Output: `dist`).
4. (Opcional) Agrega la variable `VITE_FORMSPREE_ENDPOINT`.
5. Presiona **Deploy**.

## Créditos

- Iconos: [Lucide](https://lucide.dev)
- Tipografías: Fraunces y DM Sans (Google Fonts)
- Imágenes temporales: [Unsplash](https://unsplash.com) (se reemplazan por las fotos del negocio)
- Calificación (4.9 de 5, 40 opiniones): Google Maps
