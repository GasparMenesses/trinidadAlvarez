import { FORM_ENDPOINT } from '../config.js'

// Envía la consulta al email de Trinidad a través del endpoint AJAX de FormSubmit.
// Responde { success: "true" } cuando el correo se envió. Si el formulario todavía no fue
// activado, responde success "false" con un mensaje que habla de "Activation".
export async function sendConsulta(payload) {
  let response
  try {
    response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined,
    })
  } catch (cause) {
    const error = new Error('No pudimos conectarnos con el servicio de envío.')
    error.cause = cause
    throw error
  }

  let data = {}
  try {
    data = await response.json()
  } catch {
    // La respuesta no era JSON: se trata como error más abajo.
  }

  const ok = response.ok && (data.success === true || data.success === 'true')
  if (!ok) {
    const message = data.message || `El servicio de envío respondió con un error (${response.status}).`
    const error = new Error(message)
    error.needsActivation = /activat/i.test(message)
    throw error
  }
  return data
}
