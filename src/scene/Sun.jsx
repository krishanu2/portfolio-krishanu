import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from '../utils/scrollProgress'

function makeGlowTexture() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  gradient.addColorStop(0, 'rgba(255,230,170,1)')
  gradient.addColorStop(0.35, 'rgba(255,200,110,0.55)')
  gradient.addColorStop(1, 'rgba(255,200,110,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)
  return new THREE.CanvasTexture(canvas)
}

export default function Sun() {
  const spriteRef = useRef(null)
  const texture = useMemo(makeGlowTexture, [])

  useFrame(() => {
    const t = scrollState.value
    const sprite = spriteRef.current
    if (!sprite) return
    const y = -60 + t * 110
    sprite.position.set(0, y, -780)
    const scale = 70 + t * 50
    sprite.scale.set(scale, scale, 1)
    sprite.material.opacity = THREE.MathUtils.clamp((t - 0.15) / 0.5, 0, 1)
  })

  return (
    <sprite ref={spriteRef}>
      <spriteMaterial map={texture} transparent depthWrite={false} opacity={0} />
    </sprite>
  )
}
