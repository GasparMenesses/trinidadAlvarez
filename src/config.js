// Datos de contacto y configuración general del sitio.
// Si cambia el teléfono, el email o las redes, alcanza con editar este archivo.

export const CONTACT = {
  email: 'dra.trinidadalvarez@gmail.com',
  phoneDisplay: '099 44 93 01',
  phoneHref: 'tel:+59899449301',
  whatsapp: '59899449301',
  city: 'Colonia del Sacramento',
  country: 'Uruguay',
  instagram: 'https://www.instagram.com/talvarez.abogada/',
  instagramHandle: '@talvarez.abogada',
  linkedin: 'https://www.linkedin.com/in/trinidad-alvarez-avondet/',
}

// Las consultas del formulario se envían con FormSubmit (https://formsubmit.co):
// un servicio gratuito que reenvía cada consulta al email, sin servidor propio ni registro.
// La primera vez que alguien envía el formulario, FormSubmit le manda a Trinidad un correo
// para activarlo ("Activate Form"). Después de activarlo, FormSubmit le envía un alias
// aleatorio: si lo guardás en un archivo .env como
//   VITE_FORM_ENDPOINT=https://formsubmit.co/ajax/ALIAS
// el email deja de aparecer en el código publicado.
export const FORM_ENDPOINT =
  import.meta.env.VITE_FORM_ENDPOINT || `https://formsubmit.co/ajax/${CONTACT.email}`

export const WHATSAPP_GREETING = 'Hola Trinidad, te escribo desde tu web. Quería hacerte una consulta.'

export function whatsappLink(text = WHATSAPP_GREETING) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`
}

export function mailtoLink(subject = '', body = '') {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const query = params.toString().replace(/\+/g, '%20')
  return `mailto:${CONTACT.email}${query ? `?${query}` : ''}`
}
