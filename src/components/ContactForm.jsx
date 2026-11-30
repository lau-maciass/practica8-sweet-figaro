import { useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Send, Settings } from 'lucide-react'
import { business } from '../data/business'

/**
 * ============================================================
 *  ✉️ PUNTO DE CONFIGURACIÓN DEL FORMULARIO
 *  El envío real se hace con Formspree (servicio gratuito).
 *  Define la variable de entorno VITE_FORMSPREE_ENDPOINT
 *  (ver .env.example y README.md). Sin ella, el formulario
 *  valida los datos pero NO simula un envío: avisa que falta
 *  la configuración.
 * ============================================================
 */
const FORM_ENDPOINT = (import.meta.env.VITE_FORMSPREE_ENDPOINT || '').trim()
const isConfigured = /^https:\/\/formspree\.io\/f\/[\w-]+$/.test(FORM_ENDPOINT)

const initialValues = { name: '', email: '', phone: '', subject: '', message: '' }

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_REGEX = /^[+()\d\s.-]+$/

function validate(values) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const phone = values.phone.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (!name) errors.name = 'Escribe tu nombre.'
  else if (name.length < 2) errors.name = 'El nombre debe tener al menos 2 caracteres.'

  if (!email) errors.email = 'Escribe tu correo electrónico.'
  else if (!EMAIL_REGEX.test(email)) errors.email = 'El correo no tiene un formato válido (ej. nombre@correo.com).'

  if (phone) {
    const digits = phone.replace(/\D/g, '')
    if (!PHONE_REGEX.test(phone) || digits.length < 10 || digits.length > 13) {
      errors.phone = 'Escribe un teléfono válido de 10 dígitos (puedes incluir lada).'
    }
  }

  if (!subject) errors.subject = 'Escribe el asunto de tu mensaje.'
  else if (subject.length < 3) errors.subject = 'El asunto es muy corto.'

  if (!message) errors.message = 'Escribe tu mensaje.'
  else if (message.length < 10) errors.message = 'El mensaje debe tener al menos 10 caracteres.'

  return errors
}

const fields = [
  { name: 'name', label: 'Nombre', type: 'text', autoComplete: 'name', required: true, placeholder: 'Tu nombre' },
  { name: 'email', label: 'Correo electrónico', type: 'email', autoComplete: 'email', required: true, placeholder: 'nombre@correo.com' },
  { name: 'phone', label: 'Teléfono', type: 'tel', autoComplete: 'tel', required: false, placeholder: '33 1234 5678' },
  { name: 'subject', label: 'Asunto', type: 'text', autoComplete: 'off', required: true, placeholder: '¿Sobre qué nos escribes?' },
]

export default function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  // idle | sending | success | error | unconfigured
  const [status, setStatus] = useState('idle')

  const handleChange = (event) => {
    const { name, value } = event.target
    const next = { ...values, [name]: value }
    setValues(next)
    if (touched[name]) setErrors(validate(next))
    if (status !== 'sending') setStatus('idle')
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors(validate(values))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validation = validate(values)
    setErrors(validation)
    setTouched({ name: true, email: true, phone: true, subject: true, message: true })

    if (Object.keys(validation).length > 0) {
      const firstInvalid = event.currentTarget.querySelector(`[name="${Object.keys(validation)[0]}"]`)
      firstInvalid?.focus()
      return
    }

    if (!isConfigured) {
      setStatus('unconfigured')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          nombre: values.name.trim(),
          email: values.email.trim(),
          telefono: values.phone.trim() || 'No proporcionado',
          asunto: values.subject.trim(),
          mensaje: values.message.trim(),
          _subject: `Sitio web ${business.name}: ${values.subject.trim()}`,
        }),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setStatus('success')
      setValues(initialValues)
      setTouched({})
      setErrors({})
    } catch {
      setStatus('error')
    }
  }

  const fieldError = (name) => (touched[name] ? errors[name] : undefined)

  return (
    <div id="formulario" className="contact-form-wrap reveal">
      <div className="contact-form__header">
        <h3>Envíanos un mensaje</h3>
        <p>
          Los campos marcados con <span className="req">*</span> son obligatorios.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="contact-form__row">
          {fields.map((field) => {
            const error = fieldError(field.name)
            return (
              <div key={field.name} className={`form-field ${error ? 'has-error' : ''}`}>
                <label htmlFor={`cf-${field.name}`}>
                  {field.label} {field.required ? <span className="req">*</span> : <span className="opt">(opcional)</span>}
                </label>
                <input
                  id={`cf-${field.name}`}
                  name={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  value={values[field.name]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-required={field.required}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `cf-${field.name}-error` : undefined}
                />
                {error && (
                  <span id={`cf-${field.name}-error`} className="form-field__error" role="alert">
                    <AlertCircle size={14} /> {error}
                  </span>
                )}
              </div>
            )
          })}
        </div>

        <div className={`form-field ${fieldError('message') ? 'has-error' : ''}`}>
          <label htmlFor="cf-message">
            Mensaje <span className="req">*</span>
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={5}
            placeholder="Cuéntanos tu consulta o solicitud…"
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={Boolean(fieldError('message'))}
            aria-describedby={fieldError('message') ? 'cf-message-error' : undefined}
          />
          {fieldError('message') && (
            <span id="cf-message-error" className="form-field__error" role="alert">
              <AlertCircle size={14} /> {fieldError('message')}
            </span>
          )}
        </div>

        {!isConfigured && status !== 'unconfigured' && (
          <p className="contact-form__notice">
            <Settings size={14} /> Envío pendiente de configurar: el formulario valida tus datos, pero todavía no está
            conectado a un servicio de correo.
          </p>
        )}

        <button type="submit" className="btn btn--primary btn--lg contact-form__submit" disabled={status === 'sending'}>
          {status === 'sending' ? (
            <>
              <Loader2 size={18} className="spin" /> Enviando…
            </>
          ) : (
            <>
              <Send size={18} /> Enviar mensaje
            </>
          )}
        </button>

        <div aria-live="polite">
          {status === 'success' && (
            <div className="form-status form-status--success">
              <CheckCircle2 size={22} />
              <div>
                <strong>¡Mensaje enviado!</strong>
                <p>Gracias por escribir a {business.name}. Tu mensaje se envió correctamente.</p>
              </div>
            </div>
          )}
          {status === 'error' && (
            <div className="form-status form-status--error">
              <AlertCircle size={22} />
              <div>
                <strong>No se pudo enviar el mensaje</strong>
                <p>
                  Revisa tu conexión e inténtalo de nuevo, o llama al{' '}
                  <a href={business.contact.phoneHref}>{business.contact.phoneDisplay}</a>.
                </p>
              </div>
            </div>
          )}
          {status === 'unconfigured' && (
            <div className="form-status form-status--warning">
              <Settings size={22} />
              <div>
                <strong>Tus datos son válidos, pero el mensaje no se envió</strong>
                <p>
                  El servicio de envío aún no está configurado (falta <code>VITE_FORMSPREE_ENDPOINT</code>). Mientras
                  tanto, puedes llamar al <a href={business.contact.phoneHref}>{business.contact.phoneDisplay}</a> o
                  escribir por{' '}
                  <a href={business.contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                  .
                </p>
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  )
}
