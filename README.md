# Trinidad Alvarez · Abogada — sitio web

Sitio de una sola página hecho con **React 19 + Vite** y **CSS propio** (sin frameworks de estilos).
La identidad visual sale de su Instagram [@talvarez.abogada](https://www.instagram.com/talvarez.abogada/):
bordó `#824040`, marfil `#FFFFF7`, rosa empolvado `#BF9695`, títulos en mayúscula con Montserrat y una
serif editorial (Instrument Serif) para darle un aire moderno. Las fuentes están alojadas en el propio sitio.

## Comandos

```bash
npm install       # instalar dependencias (una sola vez)
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # genera la versión para publicar en la carpeta dist/
npm run preview   # sirve la carpeta dist/ para revisarla antes de publicar
```

## Formulario de consultas → dra.trinidadalvarez@gmail.com

El formulario envía las consultas con **[FormSubmit](https://formsubmit.co)**, un servicio gratuito que reenvía
cada envío al email, **sin servidor propio y sin crear cuenta**. Cada consulta llega con asunto
`Nueva consulta web · Área · Nombre`, en formato de tabla, y con el email de la persona como "Responder a":
alcanza con apretar *Responder* en Gmail.

**Activación (una sola vez):**

1. Publicá la web y enviá una consulta de prueba desde el formulario.
2. A `dra.trinidadalvarez@gmail.com` llega un correo de FormSubmit (revisá también *Spam* y la pestaña *Promociones*).
3. Hacé clic en **Activate Form**. Desde ese momento todas las consultas llegan directo a la bandeja.

**Opcional, ocultar el email del código:** después de activar, FormSubmit envía un alias aleatorio.
Creá un archivo `.env` (podés copiar `.env.example`) con:

```
VITE_FORM_ENDPOINT=https://formsubmit.co/ajax/ALIAS_QUE_TE_ENVIARON
```

y volvé a ejecutar `npm run build`.

Si el envío falla (sin conexión, formulario sin activar), la web ofrece mandar la misma consulta por email o
WhatsApp, con el texto ya escrito, para no perder ninguna consulta. El formulario tiene además un campo trampa
invisible contra bots.

## Qué editar y dónde

| Qué | Archivo |
| --- | --- |
| Teléfono, email, redes, ciudad | `src/config.js` |
| Áreas, servicios, formación, pasos, preguntas frecuentes | `src/data/content.js` |
| Colores y tipografías | `src/styles/base.css` (variables al inicio) |
| Foto de portada | `src/assets/trinidad.webp` |

**Foto:** la portada usa `src/assets/trinidad.webp` (1200×1500 px, optimizada desde la foto original).
Para cambiarla, reemplazá ese archivo por otra foto llamada `trinidad` (`.jpg`, `.png` o `.webp`; dejá una sola).
Lo ideal es una vertical de al menos 900 px de ancho, con la cara en el tercio superior. Si no hay ninguna foto,
la portada muestra un arco bordó con el monograma "TA" sobre una fachada con columnas.

## Publicar

`npm run build` genera la carpeta `dist/` con rutas relativas, así que funciona en cualquier hosting estático:
Netlify, Vercel, Cloudflare Pages, GitHub Pages o el hosting de un dominio propio (subiendo el contenido de
`dist/`).

## Estructura

```
src/
  components/   Nav, Hero, Marquee, Areas, About, Formacion, Process, Faq, Contact, ContactForm, Footer…
  data/         textos del sitio
  hooks/        animación de aparición al hacer scroll
  lib/          envío del formulario (FormSubmit)
  styles/       sistema visual (colores, tipografía, botones)
```
