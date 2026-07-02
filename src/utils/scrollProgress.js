export const scrollState = { value: 0, reducedMotion: false }

const isCoarsePointer =
  typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches
const isLowConcurrency =
  typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4

export const deviceProfile = { lowPower: Boolean(isCoarsePointer || isLowConcurrency) }
