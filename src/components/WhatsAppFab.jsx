import { useEffect, useState } from 'react'
import { whatsappLink } from '../config.js'
import Icon from './Icon.jsx'
import './WhatsAppFab.css'

// Botón flotante de WhatsApp: aparece al dejar la portada y se oculta en la sección de contacto.
export default function WhatsAppFab() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('inicio')
    const contact = document.getElementById('contacto')
    if (!hero || !contact) return undefined
    const state = { hero: true, contact: false }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === hero) state.hero = entry.isIntersecting
        if (entry.target === contact) state.contact = entry.isIntersecting
      })
      setVisible(!state.hero && !state.contact)
    })
    observer.observe(hero)
    observer.observe(contact)
    return () => observer.disconnect()
  }, [])

  return (
    <a
      className={`fab${visible ? ' is-visible' : ''}`}
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir a Trinidad por WhatsApp"
      tabIndex={visible ? undefined : -1}
      aria-hidden={visible ? undefined : true}
    >
      <Icon name="whatsapp" />
      <span className="fab__label">¿Hablamos?</span>
    </a>
  )
}
