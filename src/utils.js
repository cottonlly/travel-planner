import { DAY_COLORS, WD } from './constants.js'

export const yen = (n) => '¥' + Math.round(n || 0).toLocaleString('en-US')

export const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
}

const z2 = (n) => String(n).padStart(2, '0')

export const todayISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${z2(d.getMonth() + 1)}-${z2(d.getDate())}`
}

export const addDays = (iso, n) => {
  const d = new Date(iso + 'T00:00:00')
  d.setDate(d.getDate() + n)
  return `${d.getFullYear()}-${z2(d.getMonth() + 1)}-${z2(d.getDate())}`
}

export const fmtDate = (iso) => {
  const d = new Date(iso + 'T00:00:00')
  return {
    md: `${d.getMonth() + 1}/${d.getDate()}`,
    wd: WD[d.getDay()],
    long: `${d.getMonth() + 1} 月 ${d.getDate()} 日 · ${WD[d.getDay()]}`,
  }
}

export const sortStops = (arr) => [...arr].sort((a, b) => a.time.localeCompare(b.time))

export const dayColor = (i) => DAY_COLORS[i % DAY_COLORS.length]

export function wmoToWeather(c) {
  if (c === 0) return { label: '晴', iconKey: 'sun' }
  if (c === 1 || c === 2) return { label: '多云', iconKey: 'cloudsun' }
  if (c === 3) return { label: '阴', iconKey: 'cloud' }
  if (c === 45 || c === 48) return { label: '雾', iconKey: 'fog' }
  if (c >= 51 && c <= 57) return { label: '毛毛雨', iconKey: 'drizzle' }
  if (c >= 61 && c <= 67) return { label: '雨', iconKey: 'rain' }
  if (c >= 71 && c <= 77) return { label: '雪', iconKey: 'snow' }
  if (c >= 80 && c <= 82) return { label: '阵雨', iconKey: 'rain' }
  if (c >= 85 && c <= 86) return { label: '阵雪', iconKey: 'snow' }
  if (c >= 95) return { label: '雷雨', iconKey: 'storm' }
  return { label: '—', iconKey: 'cloud' }
}
