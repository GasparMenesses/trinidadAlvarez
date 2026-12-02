import { CONTACT } from '../config.js'
import { VALUES } from '../data/content.js'
import Icon from './Icon.jsx'
import './About.css'

export default function About() {
  return (
    <section id="sobre-mi" className="section about">
      <div className="container about__grid">
        <div className="about__visual" data-reveal>
          <div className="card-stack">
            <div className="card-stack__back grain" aria-hidden="true">
              <span className="card-stack__mono">TA</span>
            </div>
            <article className="bizcard" aria-label="Tarjeta de contacto">
              <div className="bizcard__brand">
                <Icon name="scale" strokeWidth={1} className="bizcard__icon" />
                <p className="bizcard__name">Trinidad Alvarez</p>
                <p className="bizcard__role">Abogada</p>
              </div>
              <span className="bizcard__rule" aria-hidden="true" />
              <ul className="bizcard__list">
                <li>
                  <Icon name="phone" />
                  <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
                </li>
                <li>
                  <Icon name="mail" />
                  <a href={`mailto:${CONTACT.email}`}>
                    {CONTACT.email.split('@')[0]}
                    <wbr />@{CONTACT.email.split('@')[1]}
                  </a>
                </li>
                <li>
                  <Icon name="pin" />
                  <span>Colonia, Uruguay</span>
                </li>
              </ul>
            </article>
          </div>
        </div>

        <div className="about__copy">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__num">§ 02</span> Sobre mí
          </p>
          <h2 className="section-title" data-reveal>
            Derecho con nombre y <em>apellido</em>.
          </h2>
          <div className="about__text" data-reveal>
            <p className="about__intro">
              Soy Trinidad Alvarez Avondet, abogada y procuradora egresada de la Universidad de la República. Ejerzo en
              Colonia del Sacramento y brindo asesoramiento y servicios jurídicos en derecho civil, laboral, de familia
              y administrativo.
            </p>
            <p>
              Creo en un ejercicio del derecho cercano y transparente: que entiendas en qué situación estás, cuáles son
              tus opciones y qué va a pasar en cada etapa. Por eso atiendo cada consulta personalmente, de principio a
              fin.
            </p>
          </div>

          <ul className="values">
            {VALUES.map((value, i) => (
              <li key={value.title} className="value" data-reveal style={{ '--d': i * 110 }}>
                <span className="value__icon" aria-hidden="true">
                  <Icon name={value.icon} />
                </span>
                <h3 className="value__title">{value.title}</h3>
                <p className="value__text">{value.text}</p>
              </li>
            ))}
          </ul>

          <div className="about__links" data-reveal>
            <a className="link-arrow" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
              Ver perfil en LinkedIn <Icon name="arrowUpRight" />
            </a>
            <a className="link-arrow" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
              Seguir en Instagram <Icon name="arrowUpRight" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
