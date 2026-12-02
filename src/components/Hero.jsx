import { useEffect, useState } from 'react'
import { whatsappLink } from '../config.js'
import Icon from './Icon.jsx'
import Seal from './Seal.jsx'
import './Hero.css'

// Si existe src/assets/trinidad.(jpg|png|webp), se usa como foto de portada.
// Si no, se muestra una ilustración con su monograma.
const photos = import.meta.glob('../assets/trinidad.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
})
const PHOTO = Object.values(photos)[0]

const WORDS = ['civil', 'laboral', 'de familia', 'administrativo']

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setInterval(() => setIndex((current) => (current + 1) % WORDS.length), 2600)
    return () => clearInterval(timer)
  }, [])

  const previous = (index - 1 + WORDS.length) % WORDS.length

  return (
    <section id="inicio" className="hero grain">
      <span className="hero__glyph" aria-hidden="true">
        §
      </span>

      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow hero-in">
            <span className="eyebrow__line" aria-hidden="true" />
            Abogada · Colonia, Uruguay
          </p>

          <h1 className="hero__title">
            <span className="hero__line">
              <span>Trinidad</span>
            </span>{' '}
            <span className="hero__line">
              <em>Alvarez</em>
            </span>
          </h1>

          <p className="hero__lead hero-in" style={{ '--d': 450 }}>
            Asesoramiento y servicios jurídicos{' '}
            <span className="hero__nowrap">
              en derecho{' '}
              <span className="rotator" aria-hidden="true">
                {WORDS.map((word, i) => (
                  <span
                    key={word}
                    className={`rotator__word${i === index ? ' is-current' : ''}${i === previous ? ' is-prev' : ''}`}
                  >
                    {word}
                  </span>
                ))}
              </span>
            </span>
            <span className="sr-only">civil, laboral, de familia y administrativo.</span>
          </p>
          <p className="hero__sub hero-in" style={{ '--d': 560 }}>
            Te acompaño con cercanía, claridad y compromiso en cada paso, para que entiendas tu situación y tomes
            las mejores decisiones.
          </p>

          <div className="hero__actions hero-in" style={{ '--d': 680 }}>
            <a href="#contacto" className="btn btn--primary">
              Escribime tu consulta <Icon name="arrowRight" />
            </a>
            <a href={whatsappLink()} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="hero__visual hero-in" style={{ '--d': 200 }}>
          <div className="arch">
            <span className="arch__outline" aria-hidden="true" />
            <div className={`arch__frame${PHOTO ? ' arch__frame--photo' : ''}`}>
              {PHOTO ? (
                <img
                  src={PHOTO}
                  alt="Trinidad Alvarez, abogada, frente a la escalinata de un edificio con columnas"
                  fetchPriority="high"
                  decoding="async"
                />
              ) : (
                <ArchArt />
              )}
            </div>
            <Seal className="hero__seal" />
            <div className="hero__note">
              <span className="hero__note-icon" aria-hidden="true">
                <Icon name="mail" />
              </span>
              <p>
                <strong>Consultas online</strong>
                Escribime desde la web: tu mensaje llega directo a mi correo.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container hero__meta hero-in" style={{ '--d': 900 }}>
        <span>Colonia del Sacramento — Uruguay</span>
        <a href="#areas" className="hero__scroll">
          Deslizá <span aria-hidden="true" />
        </a>
        <span>Civil · Laboral · Familia · Administrativo</span>
      </div>
    </section>
  )
}

// Ilustración de respaldo: monograma sobre una fachada con columnas (como la de su foto de perfil).
function ArchArt() {
  const columns = [62, 106, 150, 194, 238]
  return (
    <svg
      className="arch__art"
      viewBox="0 0 300 400"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Monograma TA sobre la fachada de un edificio con columnas"
    >
      <defs>
        <radialGradient id="arch-glow" cx="50%" cy="28%" r="80%">
          <stop offset="0" stopColor="#a05a57" />
          <stop offset="0.55" stopColor="#824040" />
          <stop offset="1" stopColor="#562629" />
        </radialGradient>
      </defs>
      <rect width="300" height="400" fill="url(#arch-glow)" />
      <g fill="none" stroke="#fffff7" strokeOpacity="0.42" strokeWidth="1.1" strokeLinecap="round">
        <path d="M36 246 150 206l114 40Z" />
        <path d="M26 252h248M30 259h240" />
        {columns.map((x) => (
          <g key={x}>
            <path d={`M${x - 13} 266h26M${x - 11} 271h22`} />
            <path d={`M${x - 9} 271v86M${x + 9} 271v86`} />
            <path d={`M${x - 3} 276v76M${x + 3} 276v76`} strokeOpacity="0.28" />
            <path d={`M${x - 12} 362h24`} />
          </g>
        ))}
        <path d="M18 367h264M10 375h280M2 383h296" />
      </g>
      <text
        x="150"
        y="152"
        textAnchor="middle"
        fontFamily="'Instrument Serif', serif"
        fontStyle="italic"
        fontSize="120"
        fill="#fffff7"
      >
        TA
      </text>
      <text
        x="150"
        y="184"
        textAnchor="middle"
        fontFamily="'Montserrat Variable', sans-serif"
        fontSize="9"
        fontWeight="600"
        letterSpacing="5"
        fill="#ead9d5"
      >
        ABOGADA
      </text>
    </svg>
  )
}
