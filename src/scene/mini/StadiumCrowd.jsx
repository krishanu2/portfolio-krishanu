import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function CrowdPoints() {
  const { positions, colors } = useMemo(() => {
    const pos = []
    const col = []
    const c = new THREE.Color()

    for (let row = 0; row < 9; row++) {
      const r = 0.9 + row * 0.24
      const count = Math.floor(Math.PI * r / 0.14)
      for (let j = 0; j < count; j++) {
        const t = j / count
        const a = Math.PI * 0.04 + t * Math.PI * 0.92
        pos.push(Math.cos(a) * r, Math.sin(a) * r * 0.42 - 0.15 + row * 0.07, 0)
        const hue = Math.random() < 0.12 ? 0.13 : (Math.random() < 0.3 ? 0.58 : 0.0)
        const sat = hue === 0.0 ? 0 : 0.75
        const lit = 0.28 + Math.random() * 0.38
        c.setHSL(hue, sat, lit)
        col.push(c.r, c.g, c.b)
      }
    }

    return {
      positions: new Float32Array(pos),
      colors: new Float32Array(col),
    }
  }, [])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.055} vertexColors sizeAttenuation />
    </points>
  )
}

function SweepLight() {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime() * 0.55
    ref.current.position.x = Math.sin(t) * 1.4
    ref.current.position.z = 1.2 + Math.cos(t * 0.7) * 0.3
  })
  return <pointLight ref={ref} position={[0, 1.5, 1.2]} intensity={6} color="#f5e8c0" distance={3.5} decay={2} />
}

export default function StadiumCrowd() {
  return (
    <>
      <ambientLight intensity={0.18} />

      {/* Playing field — CircleGeometry scaled on Y to fake an ellipse
          (there's no such thing as EllipseGeometry in three.js) */}
      <mesh position={[0, -0.58, -0.04]} scale={[1, 0.3 / 0.88, 1]}>
        <circleGeometry args={[0.88, 48]} />
        <meshBasicMaterial color="#0c3515" />
      </mesh>
      <mesh position={[0, -0.58, -0.03]} scale={[1, 0.24 / 0.82, 1]}>
        <circleGeometry args={[0.82, 48]} />
        <meshBasicMaterial color="#0f4020" />
      </mesh>
      {/* Field center circle */}
      <mesh position={[0, -0.58, -0.02]}>
        <ringGeometry args={[0.1, 0.12, 32]} />
        <meshBasicMaterial color="#1a6030" side={THREE.DoubleSide} />
      </mesh>

      <CrowdPoints />
      <SweepLight />

      <pointLight position={[0, -0.58, 0.5]} intensity={0.7} color="#f5e8a0" distance={2.5} decay={2} />
    </>
  )
}
