import { Sparkles, X, Plus } from 'lucide-react'
import { CATEGORIES } from '../constants.js'
import { yen, rgba } from '../utils.js'

export default function AISuggestions({ loading, error, list, onAdd, onDismiss, onClose, onRetry }) {
  return (
    <div className="tp-ai-panel">
      <div className="tp-ai-head">
        <span className="tp-ai-title"><Sparkles size={14} /> AI 给这一天的建议</span>
        <button className="tp-icon-btn" title="关闭" onClick={onClose}><X size={15} /></button>
      </div>
      {loading && (
        <div className="tp-ai-loading">
          <span className="tp-spin tp-spin-dark" /> 正在结合你已有的安排生成建议…
        </div>
      )}
      {!loading && error && (
        <div className="tp-ai-error">
          {error} <button className="tp-link" onClick={onRetry}>重试</button>
        </div>
      )}
      {!loading && !error && list.length === 0 && (
        <div className="tp-ai-empty">建议都加完啦。</div>
      )}
      {!loading && !error && list.length > 0 && (
        <ul className="tp-ai-list">
          {list.map((sg, i) => {
            const cat = CATEGORIES[sg.cat] || CATEGORIES.sight
            const Icon = cat.Icon
            return (
              <li key={i} className="tp-ai-item">
                <span className="tp-ai-time">{sg.time}</span>
                <div className="tp-ai-body">
                  <div className="tp-ai-item-top">
                    <span className="tp-chip" style={{ color: cat.color, background: rgba(cat.color, 0.12) }}>
                      <Icon size={12} /> {cat.label}
                    </span>
                    <span className="tp-ai-name">{sg.title}</span>
                    <span className="tp-cost">{sg.cost > 0 ? yen(sg.cost) : '免费'}</span>
                  </div>
                  {sg.note && <div className="tp-ai-note">{sg.note}</div>}
                </div>
                <div className="tp-ai-actions">
                  <button className="tp-add-mini" onClick={() => onAdd(sg, i)}><Plus size={13} /> 添加</button>
                  <button className="tp-icon-btn" title="忽略" onClick={() => onDismiss(i)}><X size={14} /></button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
