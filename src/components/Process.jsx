import { useEffect, useRef } from 'react'
import { STEPS } from '../data/content.js'
import './Process.css'

export default function Process() {
  const stepsRef = useRef(null)

  // La línea se "dibuja" a medida que el punto de lectura (70% de la pantalla) recorre los pasos.
  useEffect(() => {
    const element = stepsRef.current
    if (!element) return undefined
    let frame = 0
    const update = () => {
      frame = 0
      const rect = element.getBoundingClientRect()
      const progress = (window.innerHeight * 0.7 - rect.top) / Math.max(rect.height, 1)
      element.style.setProperty('--progress', Math.min(1, Math.max(0, progress)).toFixed(3))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section id="como-trabajo" className="section process grain">
      <span className="process__glyph" aria-hidden="true">
        juntos
      </span>
      <div className="container">
        <header className="section-head" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow__num">§ 04</span> Cómo trabajo
          </p>
          <h2 className="section-title">
            Así trabajamos <em>juntos</em>.
          </h2>
          <p className="section-lead">Un proceso simple y transparente, para que sepas siempre qué esperar.</p>
        </header>

        <div className="steps" ref={stepsRef}>
          <span className="steps__track" aria-hidden="true" />
          <ol className="steps__list">
            {STEPS.map((step, i) => (
              <li key={step.title} className="step" style={{ '--i': i }}>
                <span className="step__num" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="step__title">{step.title}</h3>
                <p className="step__text">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
