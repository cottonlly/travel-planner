import { MODES } from '../constants.js'

export default function Leg({ travel }) {
  const m = MODES[travel.mode] || MODES.walk
  const Icon = m.Icon
  return (
    <div className="tp-leg">
      <div className="tp-rail" />
      <div className="tp-leg-body">
        <span className="tp-leg-pill">
          <Icon size={12} /> {m.label} · {travel.mins} 分钟 · {travel.km} km
        </span>
      </div>
    </div>
  )
}
