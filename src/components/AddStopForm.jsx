import { X } from 'lucide-react'
import { CATEGORIES, CAT_ORDER } from '../constants.js'

export default function AddStopForm({ draft, setDraft, onSave, onCancel }) {
  const set = (k) => (e) => setDraft({ ...draft, [k]: e.target.value })
  return (
    <div className="tp-stop">
      <div className="tp-rail"><span className="tp-node tp-node-draft" /></div>
      <div className="tp-form">
        <div className="tp-form-head">
          添加一站
          <button className="tp-icon-btn" title="取消" onClick={onCancel}><X size={15} /></button>
        </div>
        <div className="tp-form-grid">
          <label className="tp-field tp-f-time">
            <span>时间</span>
            <input type="time" value={draft.time} onChange={set('time')} />
          </label>
          <label className="tp-field tp-f-title">
            <span>地点 / 活动</span>
            <input placeholder="例如：金阁寺" value={draft.title} onChange={set('title')} />
          </label>
          <label className="tp-field">
            <span>类别</span>
            <select value={draft.cat} onChange={set('cat')}>
              {CAT_ORDER.map((k) => <option key={k} value={k}>{CATEGORIES[k].label}</option>)}
            </select>
          </label>
          <label className="tp-field">
            <span>花费</span>
            <input type="number" min="0" placeholder="0" value={draft.cost} onChange={set('cost')} />
          </label>
          <label className="tp-field">
            <span>时长 (分钟)</span>
            <input type="number" min="0" placeholder="60" value={draft.dur} onChange={set('dur')} />
          </label>
          <label className="tp-field tp-f-note">
            <span>备注</span>
            <input placeholder="选填" value={draft.note} onChange={set('note')} />
          </label>
        </div>
        <div className="tp-form-foot">
          <button className="tp-btn-ghost" onClick={onCancel}>取消</button>
          <button className="tp-btn-solid" onClick={onSave} disabled={!draft.title.trim()}>保存这一站</button>
        </div>
      </div>
    </div>
  )
}
