import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data/content.js'
import { CONTACT } from '../config.js'
import Icon from './Icon.jsx'
import './Nav.css'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  // Fondo al hacer scroll + barra de progreso de lectura.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const doc = document.documentElement
      const max = Math.max(1, doc.scrollHeight - doc.clientHeight)
      doc.style.setProperty('--scroll-progress', (window.scrollY / max).toFixed(4))
      setScrolled(window.scrollY > 24)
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

  // Resalta la sección visible ("Formación" cuenta como parte de "Sobre mí").
  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]')
    const aliases = { formacion: 'sobre-mi' }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(aliases[entry.target.id] ?? entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // Menú móvil: bloquea el scroll y se cierra con Escape.
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header className={`nav${scrolled ? ' nav--scrolled' : ''}${open ? ' nav--open' : ''}`}>
        <div className="nav__progress" aria-hidden="true" />
        <div className="container nav__inner">
          <a href="#inicio" className="brand" onClick={close} aria-label="Trinidad Alvarez, Abogada — inicio">
            <span className="brand__mark" aria-hidden="true">
              <Icon name="scale" strokeWidth={1.5} />
            </span>
            <span className="brand__text" aria-hidden="true">
              <span className="brand__name">Trinidad Alvarez</span>
              <span className="brand__role">Abogada</span>
            </span>
          </a>

          <nav className="nav__links" aria-label="Principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={active === link.id ? 'is-active' : undefined}
                aria-current={active === link.id ? 'location' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#contacto" className="btn btn--primary btn--sm nav__cta">
            Consultá <Icon name="arrowUpRight" />
          </a>

          <button
            type="button"
            className="nav__burger"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div id="menu-movil" className={`mobile-menu${open ? ' is-open' : ''}`} inert={!open}>
        <nav aria-label="Menú">
          <ol className="mobile-menu__links">
            {NAV_LINKS.map((link, index) => (
              <li key={link.id} style={{ '--i': index }}>
                <a href={`#${link.id}`} onClick={close}>
                  <span className="mobile-menu__num">0{index + 1}</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mobile-menu__foot">
          <a href={CONTACT.phoneHref}>
            <Icon name="phone" /> {CONTACT.phoneDisplay}
          </a>
          <a href={`mailto:${CONTACT.email}`}>
            <Icon name="mail" /> {CONTACT.email}
          </a>
          <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
            <Icon name="instagram" /> {CONTACT.instagramHandle}
          </a>
        </div>
      </div>
    </>
  )
}
