import {
  Landmark, UtensilsCrossed, TramFront, BedDouble, Ticket, ShoppingBag,
  Footprints, Bus, Car,
  Sun, Cloud, CloudSun, CloudFog, CloudDrizzle, CloudRain, CloudSnow, CloudLightning,
} from 'lucide-react'

export const DAY_COLORS = ['#2B54F0', '#0FB5A6', '#FB6A56', '#7C5CFC', '#DB4BC0']

export const CATEGORIES = {
  sight: { label: '观光', color: '#2B54F0', Icon: Landmark },
  food:  { label: '餐饮', color: '#FB6A56', Icon: UtensilsCrossed },
  move:  { label: '交通', color: '#0FB5A6', Icon: TramFront },
  stay:  { label: '住宿', color: '#7C5CFC', Icon: BedDouble },
  play:  { label: '体验', color: '#F5A524', Icon: Ticket },
  shop:  { label: '购物', color: '#DB4BC0', Icon: ShoppingBag },
}

export const CAT_ORDER = ['sight', 'food', 'move', 'stay', 'play', 'shop']

export const MODES = {
  walk:  { label: '步行', Icon: Footprints },
  train: { label: '电车', Icon: TramFront },
  bus:   { label: '公交', Icon: Bus },
  taxi:  { label: '打车', Icon: Car },
}

export const WEATHER_ICONS = {
  sun: Sun, cloudsun: CloudSun, cloud: Cloud, fog: CloudFog,
  drizzle: CloudDrizzle, rain: CloudRain, snow: CloudSnow, storm: CloudLightning,
}

export const WD = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
