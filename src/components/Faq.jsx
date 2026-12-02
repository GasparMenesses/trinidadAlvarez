import { useState } from 'react'
import { FAQS } from '../data/content.js'
import Icon from './Icon.jsx'
import './Faq.css'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id="preguntas" className="section faq">
      <div className="container faq__grid">
        <header className="faq__head" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow__num">§ 05</span> Preguntas frecuentes
          </p>
          <h2 className="section-title">
            Antes de <em>escribirme</em>.
          </h2>
          <p className="section-lead">
            Algunas dudas habituales sobre cómo trabajo. Si la tuya no está acá, escribime y la conversamos.
          </p>
          <a href="#contacto" className="link-arrow">
            Hacer una consulta <Icon name="arrowRight" />
          </a>
        </header>

        <div className="faq__list">
          {FAQS.map((item, i) => {
            const isOpen = open === i
            return (
              <div
                key={item.q}
                className={`faq__item${isOpen ? ' is-open' : ''}`}
                data-reveal
                style={{ '--d': i * 70 }}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    className="faq__q"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    <span className="faq__icon" aria-hidden="true">
                      <Icon name="plus" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className="faq__a"
                  inert={!isOpen}
                >
                  <div className="faq__clip">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
