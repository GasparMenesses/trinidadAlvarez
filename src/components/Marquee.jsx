import { MARQUEE } from '../data/content.js'
import './Marquee.css'

// Franja bordó inclinada con los servicios desplazándose (decorativa).
export default function Marquee() {
  const items = MARQUEE.map((item) => (
    <span className="marquee__item" key={item}>
      {item}
      <span className="marquee__sep">§</span>
    </span>
  ))

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__band grain">
        <div className="marquee__track">
          <div className="marquee__group">{items}</div>
          <div className="marquee__group">{items}</div>
        </div>
      </div>
    </div>
  )
}
