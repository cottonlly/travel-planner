import { Plus } from 'lucide-react'
import { addDays, fmtDate, dayColor } from '../utils.js'

export default function DayRail({ days, startISO, activeId, onSelect, onAddDay }) {
  return (
    <div className="tp-panel">
      <div className="tp-eyebrow">行程</div>
      <ul className="tp-days">
        {days.map((d, i) => {
          const { md, wd } = fmtDate(addDays(startISO, i))
          const active = d.id === activeId
          return (
            <li key={d.id}>
              <button
                className={'tp-day-item' + (active ? ' is-active' : '')}
                style={{ '--c': dayColor(i) }}
                onClick={() => onSelect(d.id)}
              >
                <span className="tp-day-dot" />
                <span className="tp-day-n">Day {i + 1}</span>
                <span className="tp-day-date">{md} · {wd}</span>
                <span className="tp-day-count">{d.stops.length}</span>
              </button>
            </li>
          )
        })}
      </ul>
      <button className="tp-add-day" onClick={onAddDay}><Plus size={14} /> 新增一天</button>
    </div>
  )
}
