import { CONTACT, whatsappLink } from '../config.js'
import { NAV_LINKS } from '../data/content.js'
import Icon from './Icon.jsx'
import './Footer.css'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer grain">
      <div className="container">
        <div className="footer__top">
          <div className="footer__cta">
            <p className="footer__heading">¿Tenés una consulta?</p>
            <a href="#contacto" className="footer__big-link">
              Escribime <Icon name="arrowUpRight" strokeWidth={1.2} />
            </a>
          </div>

          <nav className="footer__col" aria-label="Secciones">
            <p className="footer__heading">Secciones</p>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <p className="footer__heading">Contacto</p>
            <ul>
              <li>
                <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="footer__email">
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="footer__wordmark" aria-hidden="true">
          Trinidad <em>Alvarez</em>
        </p>

        <div className="footer__bottom">
          <p>
            © {YEAR} Trinidad Alvarez · Abogada · {CONTACT.city}, {CONTACT.country}
          </p>
          <p className="footer__disclaimer">
            La información de este sitio es de carácter general y no constituye asesoramiento legal.
          </p>
          <a href="#inicio" className="footer__top-link">
            Volver arriba <Icon name="arrowUp" />
          </a>
        </div>
      </div>
    </footer>
  )
}
