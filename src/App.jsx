import { useState, useEffect, Fragment } from 'react'
import { Check, Share2, Download, Sparkles, Plus } from 'lucide-react'

import { CSS } from './styles.js'
import { CATEGORIES } from './constants.js'
import { todayISO, addDays, fmtDate, sortStops, dayColor, wmoToWeather, yen } from './utils.js'

import Logo from './components/Logo.jsx'
import DayRail from './components/DayRail.jsx'
import BudgetPanel from './components/BudgetPanel.jsx'
import TripHero from './components/TripHero.jsx'
import StopCard from './components/StopCard.jsx'
import Leg from './components/Leg.jsx'
import AddStopForm from './components/AddStopForm.jsx'
import AISuggestions from './components/AISuggestions.jsx'

const STORAGE_KEY = 'travel-planner-v1'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* ignore */ }
  return null
}

const emptyDraft = { time: '12:00', title: '', cat: 'sight', cost: '', dur: '60', note: '' }
const defaultDays = [{ id: 'd1', stops: [] }]

export default function App() {
  const saved = loadState()

  const [dest, setDest] = useState(saved?.dest ?? '')
  const [startISO, setStartISO] = useState(saved?.startISO ?? todayISO())
  const [budget, setBudget] = useState(saved?.budget ?? 10000)
  const [days, setDays] = useState(saved?.days ?? defaultDays)
  const [activeId, setActiveId] = useState(saved?.days?.[0]?.id ?? 'd1')

  const [showForm, setShowForm] = useState(false)
  const [draft, setDraft] = useState(emptyDraft)

  const [weather, setWeather] = useState(null)
  const [wxLoading, setWxLoading] = useState(false)
  const [wxError, setWxError] = useState('')
  const [lastWxCity, setLastWxCity] = useState('')

  const [aiOpen, setAiOpen] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState('')
  const [aiList, setAiList] = useState([])

  const [copied, setCopied] = useState(false)

  // Persist trip state to localStorage on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ dest, startISO, budget, days }))
    } catch { /* storage full / unavailable */ }
  }, [dest, startISO, budget, days])

  const activeIndex = Math.max(0, days.findIndex((d) => d.id === activeId))
  const activeDay = days[activeIndex] || days[0]

  const planned = days.reduce((sum, d) => sum + d.stops.reduce((s, x) => s + (x.cost || 0), 0), 0)
  const byCat = {}
  days.forEach((d) => d.stops.forEach((x) => { byCat[x.cat] = (byCat[x.cat] || 0) + (x.cost || 0) }))

  const patchDay = (dayId, fn) => setDays((ds) => ds.map((d) => (d.id === dayId ? fn(d) : d)))

  const addStop = () => {
    if (!draft.title.trim()) return
    const stop = {
      id: 's' + Date.now(),
      time: draft.time || '12:00',
      title: draft.title.trim(),
      cat: draft.cat,
      cost: parseInt(draft.cost, 10) || 0,
      dur: parseInt(draft.dur, 10) || 0,
      note: draft.note.trim(),
      booked: false,
      travel: null,
    }
    patchDay(activeId, (d) => ({ ...d, stops: sortStops([...d.stops, stop]) }))
    setDraft(emptyDraft)
    setShowForm(false)
  }

  const removeStop = (id) => patchDay(activeId, (d) => ({ ...d, stops: d.stops.filter((s) => s.id !== id) }))
  const toggleBooked = (id) => patchDay(activeId, (d) => ({ ...d, stops: d.stops.map((s) => (s.id === id ? { ...s, booked: !s.booked } : s)) }))

  const addDay = () => {
    const id = 'd' + Date.now()
    setDays((ds) => [...ds, { id, stops: [] }])
    setActiveId(id)
    setShowForm(false)
    setAiOpen(false)
  }

  const selectDay = (id) => { setActiveId(id); setShowForm(false); setAiOpen(false) }

  /* ---- live weather (Open-Meteo, no key, direct from browser) ---- */
  const fetchWeather = async (city) => {
    const q = (city || '').trim()
    if (!q) return
    setWxLoading(true); setWxError(''); setLastWxCity(q)
    try {
      const geo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=zh&format=json`
      ).then((r) => r.json())
      const loc = geo.results && geo.results[0]
      if (!loc) throw new Error('no-geo')
      const w = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${loc.latitude}&longitude=${loc.longitude}&current=temperature_2m,weather_code&timezone=auto`
      ).then((r) => r.json())
      const wx = wmoToWeather(w.current.weather_code)
      setWeather({ t: Math.round(w.current.temperature_2m), label: wx.label, iconKey: wx.iconKey, place: loc.name })
    } catch {
      setWeather(null)
      setWxError('天气获取失败')
    } finally {
      setWxLoading(false)
    }
  }

  const commitDest = () => { const q = dest.trim(); if (q && q !== lastWxCity) fetchWeather(q) }

  /* ---- AI suggestions via /api/suggest proxy (key stays server-side) ---- */
  const getAISuggestions = async () => {
    if (!dest.trim()) return
    setAiOpen(true); setAiLoading(true); setAiError(''); setAiList([])
    const dateStr = fmtDate(addDays(startISO, activeIndex)).long
    const existing = activeDay.stops.map((s) => `${s.time} ${s.title}`).join('、') || '（还没有任何安排）'
    const prompt =
      `我在计划去「${dest.trim()}」的旅行。这是第 ${activeIndex + 1} 天（${dateStr}）的安排，目前有：${existing}。\n` +
      `请推荐 3 个适合加进这一天的地点或活动，尽量和已有安排在地理上顺路、时间上衔接。\n` +
      `只返回一个 JSON 数组，不要任何解释，也不要 markdown 代码块。格式：\n` +
      `[{"time":"HH:MM","title":"地点名","cat":"sight","cost":整数花费,"dur":整数分钟,"note":"一句话理由"}]\n` +
      `cat 只能是：sight(观光)、food(餐饮)、move(交通)、stay(住宿)、play(体验)、shop(购物)。花费用当地货币整数，免费填 0。`
    try {
      const res = await fetch('/api/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      })
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({}))
        throw new Error(error || `HTTP ${res.status}`)
      }
      const data = await res.json()
      const text = (data.content || []).map((b) => (b.type === 'text' ? b.text : '')).join('\n')
      let clean = text.replace(/```json/g, '').replace(/```/g, '').trim()
      let arr
      try { arr = JSON.parse(clean) } catch { const m = clean.match(/\[[\s\S]*\]/); arr = m ? JSON.parse(m[0]) : null }
      const valid = Array.isArray(arr) ? arr.filter((x) => x && x.title && CATEGORIES[x.cat]) : []
      if (valid.length === 0) throw new Error('empty')
      setAiList(valid)
    } catch (e) {
      setAiError(e.message === 'ANTHROPIC_API_KEY not configured on server'
        ? '服务端未配置 API Key，请在 .env.local 中设置 ANTHROPIC_API_KEY。'
        : '建议生成失败，可以再试一次。')
    } finally {
      setAiLoading(false)
    }
  }

  const addSuggestion = (sg, i) => {
    const stop = {
      id: 's' + Date.now(),
      time: sg.time || '12:00',
      title: sg.title,
      cat: CATEGORIES[sg.cat] ? sg.cat : 'sight',
      cost: parseInt(sg.cost, 10) || 0,
      dur: parseInt(sg.dur, 10) || 0,
      note: sg.note || '',
      booked: false,
      travel: null,
    }
    patchDay(activeId, (d) => ({ ...d, stops: sortStops([...d.stops, stop]) }))
    setAiList((l) => l.filter((_, idx) => idx !== i))
  }

  const dismissSuggestion = (i) => setAiList((l) => l.filter((_, idx) => idx !== i))

  /* ---- share / export ---- */
  const buildSummary = () => {
    let out = `${dest.trim() || '我的行程'} · ${days.length} 天\n`
    days.forEach((d, i) => {
      const m = fmtDate(addDays(startISO, i))
      out += `\nDay ${i + 1}  ${m.md} ${m.wd}\n`
      if (d.stops.length === 0) out += '  （待安排）\n'
      else d.stops.forEach((s) => { out += `  ${s.time}  ${s.title}${s.cost > 0 ? '  ' + yen(s.cost) : ''}\n` })
    })
    out += `\n已规划 ${yen(planned)} / 预算 ${yen(budget)}`
    return out
  }

  const onShare = async () => {
    try { await navigator.clipboard.writeText(buildSummary()); setCopied(true); setTimeout(() => setCopied(false), 1600) } catch { /* unavailable */ }
  }
  const onExport = () => { try { window.print() } catch { /* unavailable */ } }

  const dc = dayColor(activeIndex)
  const meta = fmtDate(addDays(startISO, activeIndex))
  const dayCost = activeDay.stops.reduce((s, x) => s + (x.cost || 0), 0)
  const dayDur = activeDay.stops.reduce((s, x) => s + (x.dur || 0), 0)

  return (
    <div className="tp-root">
      <style>{CSS}</style>

      <header className="tp-topbar">
        <div className="tp-brand">
          <Logo />
          <span className="tp-brand-name">途程</span>
          <span className="tp-brand-sub">Itinerary</span>
        </div>
        <div className="tp-trip-pill">{dest.trim() || '新的旅行'} · {days.length} 日</div>
        <div className="tp-actions">
          <button className="tp-btn-ghost" onClick={onShare}>
            {copied ? <><Check size={15} /> 已复制</> : <><Share2 size={15} /> 分享</>}
          </button>
          <button className="tp-btn-solid" onClick={onExport}><Download size={15} /> 导出</button>
        </div>
      </header>

      <div className="tp-shell">
        <aside className="tp-aside">
          <DayRail days={days} startISO={startISO} activeId={activeId} onSelect={selectDay} onAddDay={addDay} />
          <BudgetPanel planned={planned} budget={budget} setBudget={setBudget} byCat={byCat} />
        </aside>

        <main className="tp-main">
          <TripHero
            dest={dest} setDest={setDest} onDestCommit={commitDest}
            startISO={startISO} setStartISO={setStartISO}
            days={days} planned={planned}
            weather={weather} wxLoading={wxLoading} wxError={wxError}
            onRefreshWeather={() => fetchWeather(dest)}
          />

          <section className="tp-day" style={{ '--day': dc }}>
            <div className="tp-day-head">
              <span className="tp-day-badge">Day {activeIndex + 1}</span>
              <h2 className="tp-day-title">{meta.long}</h2>
              <div className="tp-day-right">
                <span className="tp-day-summary">{activeDay.stops.length} 站 · {dayDur} 分钟 · {yen(dayCost)}</span>
                <button
                  className="tp-ai-btn"
                  onClick={getAISuggestions}
                  disabled={!dest.trim() || aiLoading}
                  title={!dest.trim() ? '先设置目的地' : ''}
                >
                  <Sparkles size={14} /> {aiLoading ? '思考中…' : 'AI 建议'}
                </button>
              </div>
            </div>

            <div className="tp-timeline" key={activeId}>
              {activeDay.stops.length === 0 && !showForm && (
                <div className="tp-empty">
                  <div className="tp-empty-title">这一天还是空的</div>
                  <div className="tp-empty-sub">点「添加一站」自己排，或让 AI 出个主意。</div>
                </div>
              )}

              {activeDay.stops.map((s, i) => (
                <Fragment key={s.id}>
                  <StopCard stop={s} idx={i} onToggle={() => toggleBooked(s.id)} onRemove={() => removeStop(s.id)} />
                  {s.travel && i < activeDay.stops.length - 1 && <Leg travel={s.travel} />}
                </Fragment>
              ))}

              {showForm ? (
                <AddStopForm
                  draft={draft} setDraft={setDraft}
                  onSave={addStop}
                  onCancel={() => { setShowForm(false); setDraft(emptyDraft) }}
                />
              ) : (
                <div className="tp-stop tp-add-row">
                  <div className="tp-rail"><span className="tp-node tp-node-add"><Plus size={13} /></span></div>
                  <button className="tp-add-btn" onClick={() => setShowForm(true)}>添加一站</button>
                </div>
              )}
            </div>

            {aiOpen && (
              <AISuggestions
                loading={aiLoading} error={aiError} list={aiList}
                onAdd={addSuggestion} onDismiss={dismissSuggestion}
                onClose={() => setAiOpen(false)} onRetry={getAISuggestions}
              />
            )}
          </section>
        </main>
      </div>
    </div>
  )
}
