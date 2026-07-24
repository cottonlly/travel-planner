import { RefreshCw } from 'lucide-react'
import { WEATHER_ICONS } from '../constants.js'
import { Cloud } from 'lucide-react'

function WeatherIcon({ k, size }) {
  const C = WEATHER_ICONS[k] || Cloud
  return <C size={size} />
}

export default function WeatherBlock({ hasDest, weather, loading, error, onRefresh }) {
  if (!hasDest) return <span className="tp-weather tp-weather-hint">设好目的地，自动带出天气</span>
  if (loading) return <span className="tp-weather"><span className="tp-spin" /> 获取天气…</span>
  if (error) return (
    <button className="tp-weather tp-weather-btn" onClick={onRefresh}>
      <RefreshCw size={13} /> {error} · 重试
    </button>
  )
  if (weather) return (
    <span className="tp-weather">
      <WeatherIcon k={weather.iconKey} size={15} /> {weather.t}° · {weather.label}
      <button className="tp-wx-refresh" title="刷新天气" onClick={onRefresh}><RefreshCw size={12} /></button>
    </span>
  )
  return (
    <button className="tp-weather tp-weather-btn" onClick={onRefresh}>
      <RefreshCw size={13} /> 获取天气
    </button>
  )
}
