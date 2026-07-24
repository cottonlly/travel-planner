import { Wallet } from 'lucide-react'
import { CATEGORIES, CAT_ORDER } from '../constants.js'
import { yen, rgba } from '../utils.js'

export default function BudgetPanel({ planned, budget, setBudget, byCat }) {
  const pct = budget > 0 ? Math.min(100, Math.round((planned / budget) * 100)) : 0
  const rows = CAT_ORDER.filter((k) => byCat[k] > 0).map((k) => ({ k, v: byCat[k] }))
  const max = Math.max(1, ...rows.map((r) => r.v))
  const over = budget > 0 && planned > budget
  return (
    <div className="tp-panel">
      <div className="tp-eyebrow"><Wallet size={13} /> 预算</div>
      <div className="tp-budget-head">
        <span className="tp-budget-planned" style={{ color: over ? '#E0483B' : 'var(--ink)' }}>{yen(planned)}</span>
        <span className="tp-budget-slash">/</span>
        <span className="tp-budget-input">
          ¥<input
            type="number" min="0" step="500" value={budget}
            onChange={(e) => setBudget(parseInt(e.target.value, 10) || 0)}
          />
        </span>
      </div>
      <div className="tp-budget-bar">
        <span style={{ width: pct + '%', background: over ? '#E0483B' : 'var(--azure)' }} />
      </div>
      <div className="tp-budget-sub">
        {budget > 0
          ? `${pct}% 已规划 · 余 ${yen(Math.max(0, budget - planned))}`
          : '设一个预算，追踪花费'}
      </div>
      <ul className="tp-cat-list">
        {rows.length === 0 && <li className="tp-cat-empty">还没有花费记录</li>}
        {rows.map(({ k, v }) => (
          <li key={k}>
            <span className="tp-cat-dot" style={{ background: CATEGORIES[k].color }} />
            <span className="tp-cat-label">{CATEGORIES[k].label}</span>
            <span className="tp-cat-track">
              <span style={{ width: (v / max) * 100 + '%', background: rgba(CATEGORIES[k].color, 0.85) }} />
            </span>
            <span className="tp-cat-amt">{yen(v)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
