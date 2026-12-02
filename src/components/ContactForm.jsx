import { useEffect, useRef, useState } from 'react'
import { AREAS } from '../data/content.js'
import { mailtoLink, whatsappLink } from '../config.js'
import { sendConsulta } from '../lib/sendConsulta.js'
import Icon from './Icon.jsx'
import Stamp from './Stamp.jsx'

const AREA_OPTIONS = [
  ...AREAS.map((area) => ({ id: area.id, label: area.chip, title: area.title })),
  { id: 'otro', label: 'Otro / No sé', title: 'Otro / No está seguro' },
]

const PREFERENCES = [
  { id: 'email', label: 'Email' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'llamada', label: 'Llamada' },
]

const EMPTY = { nombre: '', email: '', telefono: '', mensaje: '', preferencia: 'email' }
const MAX_MESSAGE = 2000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const FIELD_ORDER = ['nombre', 'email', 'telefono', 'mensaje']
const TODAY = new Intl.DateTimeFormat('es-UY', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())

function validate(values) {
  const errors = {}
  if (values.nombre.trim().length < 2) errors.nombre = 'Contame tu nombre para saber cómo dirigirme a vos.'
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Revisá el email: lo necesito para responderte.'
  if (values.preferencia !== 'email' && values.telefono.replace(/\D/g, '').length < 8) {
    errors.telefono = 'Dejame un teléfono para poder contactarte por esa vía.'
  }
  if (values.mensaje.trim().length < 15) {
    errors.mensaje = 'Contame un poco más sobre tu consulta (al menos 15 caracteres).'
  }
  return errors
}

function Field({ id, label, hint, error, required = false, multiline = false, footer = null, className = '', ...props }) {
  const errorId = `${id}-error`
  const Control = multiline ? 'textarea' : 'input'
  return (
    <div className={`field ${className}`.trim()} data-invalid={error ? 'true' : undefined}>
      <label className="field__label" htmlFor={id}>
        {label}
        {required ? (
          <span className="field__req" aria-hidden="true">
            *
          </span>
        ) : null}
        {hint ? <span className="field__hint">{hint}</span> : null}
      </label>
      <div className="field__control">
        <Control
          id={id}
          className="field__input"
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          {...props}
        />
        <span className="field__bar" aria-hidden="true" />
      </div>
      {footer}
      {error ? (
        <p className="field__error" id={errorId}>
          <Icon name="alert" /> {error}
        </p>
      ) : null}
    </div>
  )
}

export default function ContactForm({ area, onAreaChange }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [failure, setFailure] = useState(null)
  const [sentTo, setSentTo] = useState(null)
  const formRef = useRef(null)
  const honeyRef = useRef(null)
  const successRef = useRef(null)
  const successBoxRef = useRef(null)

  // Al enviar: se centra el sello en pantalla y el foco pasa al mensaje de agradecimiento.
  useEffect(() => {
    if (status !== 'success') return
    successRef.current?.focus({ preventScroll: true })
    successBoxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [status])

  const areaTitle = AREA_OPTIONS.find((option) => option.id === area)?.title ?? 'Sin especificar'
  const preferenceLabel = PREFERENCES.find((option) => option.id === values.preferencia)?.label ?? 'Email'
  const sending = status === 'sending'

  const setField = (field) => (event) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      const clearsPhone = field === 'preferencia' && current.telefono
      if (!current[field] && !clearsPhone) return current
      const next = { ...current }
      delete next[field]
      if (clearsPhone) delete next.telefono
      return next
    })
  }

  // Borrador para enviar la consulta por email o WhatsApp si el formulario falla.
  const draft = () => {
    const lines = [
      `Hola Trinidad, soy ${values.nombre.trim() || '(nombre)'}.`,
      '',
      values.mensaje.trim() || '(consulta)',
      '',
      `Área: ${areaTitle}`,
    ]
    if (values.telefono.trim()) lines.push(`Teléfono: ${values.telefono.trim()}`)
    return lines.join('\n')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (sending) return

    const nextErrors = validate(values)
    setErrors(nextErrors)
    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field])
    if (firstInvalid) {
      formRef.current?.elements.namedItem(firstInvalid)?.focus()
      return
    }

    const name = values.nombre.trim()
    const email = values.email.trim()
    const firstName = name.split(/\s+/)[0]

    // Campo trampa para bots: si viene completo, se simula el envío y no se manda nada.
    if (honeyRef.current?.value) {
      setSentTo({ name: firstName, email })
      setStatus('success')
      return
    }

    setStatus('sending')
    setFailure(null)
    try {
      await sendConsulta({
        _subject: `Nueva consulta web · ${areaTitle} · ${name}`,
        _template: 'table',
        _replyto: email,
        Nombre: name,
        email,
        Telefono: values.telefono.trim() || 'No indicó',
        Area: areaTitle,
        Preferencia: `Contactar por ${preferenceLabel}`,
        Consulta: values.mensaje.trim(),
      })
      setSentTo({ name: firstName, email })
      setValues(EMPTY)
      onAreaChange('')
      setStatus('success')
    } catch (error) {
      setFailure({ needsActivation: Boolean(error.needsActivation) })
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="paper paper--success" ref={successBoxRef}>
        <Stamp />
        <h3 className="success__title" ref={successRef} tabIndex={-1}>
          ¡Gracias{sentTo?.name ? `, ${sentTo.name}` : ''}!
        </h3>
        <p className="success__text">
          Recibí tu consulta y te voy a responder a la brevedad
          {sentTo?.email ? (
            <>
              {' '}
              a <strong>{sentTo.email}</strong>
            </>
          ) : null}
          .
        </p>
        <p className="success__hint">
          Si es urgente, también podés escribirme por{' '}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          .
        </p>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={() => {
            setStatus('idle')
            setSentTo(null)
          }}
        >
          Enviar otra consulta
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} className="paper form" onSubmit={handleSubmit} noValidate aria-labelledby="form-title">
      <div className="paper__head">
        <div>
          <p className="paper__kicker">Formulario de consulta</p>
          <p className="paper__title" id="form-title">
            Nueva consulta
          </p>
        </div>
        <p className="paper__date">Colonia, {TODAY}</p>
      </div>

      <div className="form__grid">
        <Field
          id="f-nombre"
          name="nombre"
          label="Nombre y apellido"
          required
          autoComplete="name"
          placeholder="¿Cómo te llamás?"
          value={values.nombre}
          onChange={setField('nombre')}
          error={errors.nombre}
        />
        <Field
          id="f-email"
          name="email"
          type="email"
          label="Email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="tu@email.com"
          value={values.email}
          onChange={setField('email')}
          error={errors.email}
        />
        <Field
          id="f-telefono"
          name="telefono"
          type="tel"
          label="Teléfono / WhatsApp"
          hint={values.preferencia === 'email' ? 'Opcional' : undefined}
          required={values.preferencia !== 'email'}
          autoComplete="tel"
          inputMode="tel"
          placeholder="09X XXX XXX"
          value={values.telefono}
          onChange={setField('telefono')}
          error={errors.telefono}
        />

        <fieldset className="field field--choices">
          <legend className="field__label">¿Cómo te contacto?</legend>
          <div className="segmented">
            {PREFERENCES.map((option) => (
              <label className="segmented__option" key={option.id}>
                <input
                  type="radio"
                  name="preferencia"
                  value={option.id}
                  checked={values.preferencia === option.id}
                  onChange={setField('preferencia')}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="field field--choices field--full">
          <legend className="field__label">
            Área de tu consulta <span className="field__hint">Opcional</span>
          </legend>
          <div className="chips">
            {AREA_OPTIONS.map((option) => (
              <label className="chip" key={option.id}>
                <input
                  type="radio"
                  name="area"
                  value={option.id}
                  checked={area === option.id}
                  onChange={() => onAreaChange(option.id)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <Field
          id="f-mensaje"
          name="mensaje"
          label="Tu consulta"
          required
          multiline
          rows={5}
          maxLength={MAX_MESSAGE}
          placeholder="Contame brevemente tu situación: qué pasó, desde cuándo y qué necesitás resolver."
          value={values.mensaje}
          onChange={setField('mensaje')}
          error={errors.mensaje}
          className="field--full"
          footer={
            <span className="field__count">
              {values.mensaje.length} / {MAX_MESSAGE}
            </span>
          }
        />
      </div>

      <div className="hp" aria-hidden="true">
        <label htmlFor="f-sitio">No completar este campo</label>
        <input ref={honeyRef} id="f-sitio" type="text" name="_honey" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'error' && failure ? (
        <div className="form__alert" role="alert">
          <Icon name="alert" className="form__alert-icon" />
          <div>
            <p className="form__alert-title">
              {failure.needsActivation ? 'Falta activar el formulario' : 'No se pudo enviar tu consulta'}
            </p>
            <p>
              {failure.needsActivation
                ? 'FormSubmit envió un correo de activación a la casilla de Trinidad. Cuando haga clic en “Activate Form”, las consultas van a llegar normalmente. Mientras tanto, podés enviarla por acá:'
                : 'Puede ser un problema momentáneo de conexión. Probá de nuevo en unos segundos o enviame la consulta directamente:'}
            </p>
            <div className="form__alert-actions">
              <a className="btn btn--ghost btn--sm" href={mailtoLink(`Consulta web · ${areaTitle}`, draft())}>
                <Icon name="mail" /> Por email
              </a>
              <a className="btn btn--ghost btn--sm" href={whatsappLink(draft())} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" /> Por WhatsApp
              </a>
            </div>
          </div>
        </div>
      ) : null}

      <div className="form__footer">
        <p className="form__privacy">
          <Icon name="lock" /> Tus datos se usan solo para responder tu consulta.
        </p>
        <button type="submit" className="btn btn--primary form__submit" disabled={sending} aria-busy={sending}>
          {sending ? (
            <>
              <span className="spinner" aria-hidden="true" /> Enviando…
            </>
          ) : (
            <>
              Enviar consulta <Icon name="send" />
            </>
          )}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {sending ? 'Enviando tu consulta…' : ''}
      </p>
    </form>
  )
}
