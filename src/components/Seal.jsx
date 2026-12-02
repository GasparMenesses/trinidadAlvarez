import { useId } from 'react'
import Icon from './Icon.jsx'

// Sello circular con texto girando alrededor de la balanza.
export default function Seal({ text = 'Asesoramiento jurídico • Colonia • Uruguay • ', className = '' }) {
  const pathId = `seal-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <div className={`seal ${className}`.trim()} aria-hidden="true">
      <svg className="seal__ring" viewBox="0 0 200 200">
        <defs>
          <path id={pathId} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text className="seal__text">
          <textPath href={`#${pathId}`} textLength="462" lengthAdjust="spacing">
            {text.toUpperCase()}
          </textPath>
        </text>
      </svg>
      <span className="seal__core">
        <Icon name="scale" strokeWidth={1.4} />
      </span>
    </div>
  )
}
