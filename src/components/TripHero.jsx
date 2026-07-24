import { CalendarDays, Wallet } from 'lucide-react'
import WeatherBlock from './WeatherBlock.jsx'
import { yen } from '../utils.js'

export default function TripHero({
  dest, setDest, onDestCommit,
  startISO, setStartISO,
  days, planned,
  weather, wxLoading, wxError, onRefreshWeather,
}) {
  const totalStops = days.reduce((n, d) => n + d.stops.length, 0)
  return (
    <div className="tp-hero">
      <div className="tp-hero-top">
        <div className="tp-hero-main">
          <div className="tp-hero-eyebrow">目的地</div>
          <input
            className="tp-hero-input"
            value={dest}
            spellCheck={false}
            placeholder="输入目的地，如 东京"
            onChange={(e) => setDest(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }}
            onBlur={onDestCommit}
          />
        </div>
        <WeatherBlock
          hasDest={!!dest.trim()}
          weather={weather}
          loading={wxLoading}
          error={wxError}
          onRefresh={onRefreshWeather}
        />
      </div>
      <div className="tp-hero-stats">
        <label className="tp-stat tp-stat-edit">
          <CalendarDays size={15} /> 出发
          <input type="date" value={startISO} onChange={(e) => setStartISO(e.target.value)} />
        </label>
        <div className="tp-stat"><Wallet size={15} /><b>{yen(planned)}</b> 已规划</div>
        <div className="tp-hero-days"><b>{days.length}</b> 天 · <b>{totalStops}</b> 停靠点</div>
      </div>
    </div>
  )
}
