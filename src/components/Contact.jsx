import { CONTACT, whatsappLink } from '../config.js'
import ContactForm from './ContactForm.jsx'
import Icon from './Icon.jsx'
import './Contact.css'

const CHANNELS = [
  { icon: 'mail', label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: 'whatsapp', label: 'WhatsApp', value: CONTACT.phoneDisplay, href: whatsappLink(), external: true },
  { icon: 'phone', label: 'Teléfono', value: CONTACT.phoneDisplay, href: CONTACT.phoneHref },
  { icon: 'instagram', label: 'Instagram', value: CONTACT.instagramHandle, href: CONTACT.instagram, external: true },
  { icon: 'linkedin', label: 'LinkedIn', value: 'Trinidad Alvarez Avondet', href: CONTACT.linkedin, external: true },
]

export default function Contact({ area, onAreaChange }) {
  return (
    <section id="contacto" className="section contact">
      <div className="container contact__grid">
        <div className="contact__info">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__num">§ 06</span> Contacto
          </p>
          <h2 className="section-title contact__title" data-reveal>
            Contame tu <em>caso</em>.
          </h2>
          <p className="section-lead" data-reveal>
            Completá el formulario y tu consulta me llega directamente al correo. Si preferís, también podés
            escribirme o llamarme.
          </p>

          <ul className="channels" data-reveal>
            {CHANNELS.map((channel) => (
              <li key={channel.label}>
                <a
                  className="channel"
                  href={channel.href}
                  {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="channel__icon" aria-hidden="true">
                    <Icon name={channel.icon} />
                  </span>
                  <span className="channel__body">
                    <span className="channel__label">{channel.label}</span>
                    <span className="channel__value">{channel.value}</span>
                  </span>
                  <Icon name="arrowUpRight" className="channel__arrow" />
                </a>
              </li>
            ))}
          </ul>

          <p className="contact__place" data-reveal>
            <Icon name="pin" /> {CONTACT.city}, {CONTACT.country}
          </p>
        </div>

        <div className="contact__form" data-reveal style={{ '--d': 150 }}>
          <ContactForm area={area} onAreaChange={onAreaChange} />
        </div>
      </div>
    </section>
  )
}
