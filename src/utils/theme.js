export const NIGHT = {
  '--bg-primary': '#0d1410',
  '--bg-surface': '#16201a',
  '--accent-gold': '#c9a227',
  '--text-primary': '#f0ebdd',
  '--text-muted': '#8b9389',
  '--border-subtle': '#243029',
}

export const DAWN = {
  '--bg-primary': '#1a1610',
  '--bg-surface': '#241e14',
  '--accent-gold': '#e0b23c',
  '--text-primary': '#f5efe0',
  '--text-muted': '#a89a7c',
  '--border-subtle': '#2e2618',
}

function hexToRgb(hex) {
  const v = hex.replace('#', '')
  return [
    parseInt(v.slice(0, 2), 16),
    parseInt(v.slice(2, 4), 16),
    parseInt(v.slice(4, 6), 16),
  ]
}

function rgbToHex([r, g, b]) {
  const c = (n) => Math.round(n).toString(16).padStart(2, '0')
  return `#${c(r)}${c(g)}${c(b)}`
}

export function lerpColor(hexA, hexB, t) {
  const a = hexToRgb(hexA)
  const b = hexToRgb(hexB)
  return rgbToHex([
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ])
}

export function applyThemeAt(t) {
  const root = document.documentElement
  for (const key of Object.keys(NIGHT)) {
    root.style.setProperty(key, lerpColor(NIGHT[key], DAWN[key], t))
  }
}

export function lerpColorRGB01(hexA, hexB, t) {
  const a = hexToRgb(hexA)
  const b = hexToRgb(hexB)
  return [
    (a[0] + (b[0] - a[0]) * t) / 255,
    (a[1] + (b[1] - a[1]) * t) / 255,
    (a[2] + (b[2] - a[2]) * t) / 255,
  ]
}

export const SKY_NIGHT = { top: '#06090f', horizon: '#222e2a' }
export const SKY_DAWN = { top: '#2a2a45', horizon: '#f2a65a' }
export const SUN_COLOR = '#ffd27a'
