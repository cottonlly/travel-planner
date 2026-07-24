import { Check, Trash2, Clock } from 'lucide-react'
import { CATEGORIES } from '../constants.js'
import { yen, rgba } from '../utils.js'

export default function StopCard({ stop, idx, onToggle, onRemove }) {
  const cat = CATEGORIES[stop.cat] || CATEGORIES.sight
  const Icon = cat.Icon
  return (
    <div className="tp-stop" style={{ animationDelay: idx * 0.045 + 's' }}>
      <div className="tp-rail"><span className="tp-node" style={{ background: cat.color }} /></div>
      <div className={'tp-card' + (stop.booked ? ' is-booked' : '')}>
        <div className="tp-card-top">
          <span className="tp-time">{stop.time}</span>
          <span className="tp-chip" style={{ color: cat.color, background: rgba(cat.color, 0.12) }}>
            <Icon size={12} /> {cat.label}
          </span>
          {stop.booked && <span className="tp-booked"><Check size={11} /> 已确认</span>}
          <span className="tp-cost">{stop.cost > 0 ? yen(stop.cost) : '免费'}</span>
          <div className="tp-card-actions">
            <button className={'tp-icon-btn' + (stop.booked ? ' on' : '')} title="标记确认" onClick={onToggle}>
              <Check size={14} />
            </button>
            <button className="tp-icon-btn danger" title="删除" onClick={onRemove}>
              <Trash2 size={14} />
            </button>
          </div>
        </div>
        <div className="tp-title">{stop.title}</div>
        <div className="tp-meta">
          <span className="tp-dur"><Clock size={12} /> {stop.dur} 分钟</span>
          {stop.note && <span className="tp-note">{stop.note}</span>}
        </div>
      </div>
    </div>
  )
}
