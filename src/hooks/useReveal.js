import { useEffect } from 'react'

// Marca con [data-visible] cada elemento con [data-reveal] cuando entra en pantalla.
// Se usa un atributo (y no una clase) porque React reescribe className al re-renderizar
// (por ejemplo al abrir un acordeón) y borraría la marca.
export function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    const show = (el) => el.setAttribute('data-visible', '')
    if (!('IntersectionObserver' in window)) {
      elements.forEach(show)
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target)
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0 },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
