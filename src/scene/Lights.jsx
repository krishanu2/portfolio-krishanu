import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from '../utils/scrollProgress'

export default function Lights() {
  const sunRef = useRef(null)
  const hemiRef = useRef(null)

  useFrame(() => {
    const t = scrollState.value
    if (sunRef.current) {
      sunRef.current.position.set(0, -10 + t * 120, -500)
      sunRef.current.intensity = 0.15 + t * 1.6
      sunRef.current.color.setRGB(1, 0.78 + t * 0.1, 0.55 + t * 0.25)
    }
    if (hemiRef.current) {
      hemiRef.current.intensity = 0.25 + t * 0.5
    }
  })

  return (
    <>
      <ambientLight intensity={0.12} color="#1c2a22" />
      <hemisphereLight ref={hemiRef} args={['#2a3530', '#04060a', 0.25]} />
      <directionalLight ref={sunRef} position={[0, 60, -500]} intensity={0.15} color="#ffd9a0" />
    </>
  )
}
