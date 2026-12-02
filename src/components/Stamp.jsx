import { useId } from 'react'
import Icon from './Icon.jsx'

// Sello de "consulta recibida" que cae como un timbre al enviar el formulario.
export default function Stamp() {
  const pathId = `stamp-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <div className="stamp" aria-hidden="true">
      <svg className="stamp__svg" viewBox="0 0 200 200">
        <defs>
          <path id={pathId} d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="100" cy="100" r="89" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" strokeWidth="1" />
        <text className="stamp__text">
          <textPath href={`#${pathId}`} textLength="438" lengthAdjust="spacing">
            CONSULTA RECIBIDA • CONSULTA RECIBIDA •
          </textPath>
        </text>
      </svg>
      <span className="stamp__check">
        <Icon name="check" strokeWidth={2.2} />
      </span>
    </div>
  )
}
