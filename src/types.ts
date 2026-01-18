// spec §10.3 - State types

export interface TimeState {
  t: number // 0-1439 minuuttia vuorokaudessa
  dragging: boolean
  dragStartT: number | null
  dragHand: 'minute' | 'hour' | null
  isAnimating: boolean
}

export interface LessonStep {
  id: number
  title: string
  instruction: string
  targetTime?: number
  targetHand?: 'minute' | 'hour'
  highlightHand?: 'minute' | 'hour'
  highlightSectors?: number[]
  allowMinute: boolean
  allowHour: boolean
  checkCondition?: (t: number, startT: number) => boolean
  successMessage: string
}

export interface QuizQuestion {
  type: 'whatTime' | 'elapsed' | 'setTime'
  clockTime: number
  endTime?: number
  options?: string[]
  correctAnswer: string | number
}

export type Tab = 'lesson' | 'practice' | 'quiz' | 'settings'

// spec §9 - Asetukset
export interface Settings {
  snapMinutes: 1 | 5
  hourOverflow: boolean
  animationSpeed: 'slow' | 'normal' | 'fast'
}

export const defaultSettings: Settings = {
  snapMinutes: 5,
  hourOverflow: true,
  animationSpeed: 'normal',
}

export const animationDelays: Record<Settings['animationSpeed'], number> = {
  slow: 70,
  normal: 35,
  fast: 15,
}

// spec §5 - normalisointi
export const normalizeTime = (t: number): number => ((t % 1440) + 1440) % 1440

// spec §3.3 - muutoksen muotoilu
export const formatDelta = (delta: number): string => {
  const absDelta = Math.abs(delta)
  const h = Math.floor(absDelta / 60)
  const m = absDelta % 60
  const sign = delta >= 0 ? '+' : '-'
  if (h === 0) return `${sign}${m} min`
  if (m === 0) return `${sign}${h} h`
  return `${sign}${h} h ${m} min`
}

// spec §3.3 - selkokielinen tulkinta
export const formatDeltaVerbose = (delta: number): string => {
  const absDelta = Math.abs(delta)
  const h = Math.floor(absDelta / 60)
  const m = absDelta % 60
  const dir = delta >= 0 ? 'eteenpäin' : 'taaksepäin'
  
  if (absDelta === 0) return ''
  if (h === 0) return `Olet siirtänyt kelloa ${m} minuuttia ${dir}.`
  if (m === 0) {
    const tuntia = h === 1 ? 'tunti' : 'tuntia'
    return `Olet siirtänyt kelloa ${absDelta} minuuttia. Se on ${h} ${tuntia}.`
  }
  const tuntia = h === 1 ? 'tunti' : 'tuntia'
  return `Olet siirtänyt kelloa ${absDelta} minuuttia. Se on ${h} ${tuntia} ja ${m} minuuttia.`
}

// spec §5 - näyttö
export const formatTime = (t: number): string => {
  const h = Math.floor(t / 60)
  const m = t % 60
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`
}
