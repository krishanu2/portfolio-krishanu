import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from '../utils/scrollProgress'
import { SKY_NIGHT, SKY_DAWN, lerpColorRGB01 } from '../utils/theme'

export default function FogController() {
  const { scene } = useThree()
  const fogRef = useRef(null)

  useEffect(() => {
    const fog = new THREE.Fog(new THREE.Color(SKY_NIGHT.horizon), 90, 420)
    scene.fog = fog
    fogRef.current = fog
    return () => {
      scene.fog = null
    }
  }, [scene])

  useFrame(() => {
    if (!fogRef.current) return
    const t = scrollState.value
    const rgb = lerpColorRGB01(SKY_NIGHT.horizon, SKY_DAWN.horizon, t)
    fogRef.current.color.setRGB(...rgb)
    fogRef.current.near = 90 - t * 30
    fogRef.current.far = 420 - t * 200
  })

  return null
}
