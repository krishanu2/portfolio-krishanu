import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState, deviceProfile } from '../utils/scrollProgress'

export default function Stars() {
  const pointsRef = useRef(null)
  const starCount = deviceProfile.lowPower ? 260 : 700

  const positions = useMemo(() => {
    const arr = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      const radius = 400 + Math.random() * 380
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 0.85)
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = Math.abs(radius * Math.cos(phi)) * 0.6 + 20
      arr[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
    }
    return arr
  }, [starCount])

  useFrame(({ clock }) => {
    if (!pointsRef.current) return
    const t = scrollState.value
    pointsRef.current.material.opacity = Math.max(0, 1 - t * 1.4)
    pointsRef.current.rotation.y = clock.elapsedTime * 0.002
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#f0ebdd" size={1.4} sizeAttenuation transparent opacity={1} />
    </points>
  )
}
