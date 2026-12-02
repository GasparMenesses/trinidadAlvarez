import { useState } from 'react'
import { AREAS } from '../data/content.js'
import Icon from './Icon.jsx'
import './Areas.css'

export default function Areas({ onConsult }) {
  const [open, setOpen] = useState(AREAS[0].id)

  return (
    <section id="areas" className="section areas">
      <div className="container">
        <header className="section-head section-head--split" data-reveal>
          <div className="section-head__main">
            <p className="eyebrow">
              <span className="eyebrow__num">§ 01</span> Servicios jurídicos
            </p>
            <h2 className="section-title">
              ¿En qué te puedo <em>ayudar</em>?
            </h2>
          </div>
          <p className="section-lead">
            Cuatro áreas de práctica y un mismo enfoque: escucharte, explicarte tus opciones con claridad y defender
            tus intereses en cada instancia.
          </p>
        </header>

        <ol className="index">
          {AREAS.map((area, i) => {
            const isOpen = open === area.id
            return (
              <li
                key={area.id}
                className={`index__item${isOpen ? ' is-open' : ''}`}
                data-reveal
                style={{ '--d': i * 90 }}
              >
                <h3 className="index__heading">
                  <button
                    type="button"
                    id={`area-btn-${area.id}`}
                    className="index__trigger"
                    aria-expanded={isOpen}
                    aria-controls={`area-${area.id}`}
                    onClick={() => setOpen(isOpen ? '' : area.id)}
                  >
                    <span className="index__num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="index__title">{area.title}</span>
                    <span className="index__summary">{area.summary}</span>
                    <span className="index__toggle" aria-hidden="true">
                      <Icon name="plus" />
                    </span>
                  </button>
                </h3>

                <div
                  id={`area-${area.id}`}
                  role="region"
                  aria-labelledby={`area-btn-${area.id}`}
                  className="index__panel"
                  inert={!isOpen}
                >
                  <div className="index__clip">
                    <div className="index__content">
                      <div className="index__body">
                        <p>{area.description}</p>
                        <button type="button" className="link-arrow" onClick={() => onConsult(area.id)}>
                          Consultar sobre {area.short} <Icon name="arrowRight" />
                        </button>
                      </div>
                      <ul className="index__services">
                        {area.services.map((service, j) => (
                          <li key={service} style={{ '--j': j }}>
                            <span aria-hidden="true">§</span>
                            {service}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
