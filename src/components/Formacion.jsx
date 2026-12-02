import { DEGREES, TRAINING } from '../data/content.js'
import './Formacion.css'

export default function Formacion() {
  return (
    <section id="formacion" className="section formacion">
      <div className="container formacion__grid">
        <div className="formacion__intro">
          <header className="section-head formacion__head" data-reveal>
            <p className="eyebrow">
              <span className="eyebrow__num">§ 03</span> Formación
            </p>
            <h2 className="section-title">
              Formación y actualización <em>constante</em>.
            </h2>
            <p className="section-lead">
              Abogada egresada de la Universidad de la República, con formación en diferentes materias.
            </p>
          </header>

          <ol className="degrees" data-reveal>
            {DEGREES.map((degree) => (
              <li key={degree.year} className="degree">
                <span className="degree__year">{degree.year}</span>
                <span className="degree__body">
                  <span className="degree__title">{degree.title}</span>
                  <span className="degree__place">{degree.place}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <ul className="training">
          {TRAINING.map((group, i) => (
            <li key={group.area} className="training__card" data-reveal style={{ '--d': i * 90 }}>
              <h3 className="training__head grain">
                <span>{group.area}</span>
                <span className="training__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </h3>
              <ul className="training__items">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <p className="training__name">{item.name}</p>
                    <p className="training__org">{item.org}</p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
