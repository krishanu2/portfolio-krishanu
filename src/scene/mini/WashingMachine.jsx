import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const CLOTH = [
  { offset: 0.0, r: 0.38, color: '#4a9eff' },
  { offset: 1.26, r: 0.26, color: '#ffffff' },
  { offset: 2.51, r: 0.32, color: '#c9a227' },
  { offset: 0.63, r: 0.21, color: '#7de8c8' },
  { offset: 1.88, r: 0.30, color: '#e06060' },
]

function ClothBit({ offset, r, color }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    const a = offset + clock.getElapsedTime() * 1.1
    ref.current.position.set(Math.cos(a) * r, Math.sin(a) * r, 0)
    ref.current.rotation.z = a * 1.5
  })
  return (
    <mesh ref={ref}>
      <planeGeometry args={[0.13, 0.2]} />
      <meshBasicMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.95} />
    </mesh>
  )
}

export default function WashingMachine() {
  const drumRef = useRef()

  useFrame(({ clock }) => {
    if (drumRef.current) drumRef.current.rotation.z = clock.getElapsedTime() * 0.38
  })

  const holePts = useMemo(() => Array.from({ length: 8 }, (_, i) => ({
    a: (i / 8) * Math.PI * 2,
    r: 0.52,
  })), [])

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[2, 2, 3]} intensity={1.4} color="#ffffff" />
      <pointLight position={[0, 0, 2]} intensity={0.9} color="#4a9eff" distance={4} decay={2} />

      {/* Machine body */}
      <mesh>
        <boxGeometry args={[2.2, 2.0, 0.8]} />
        <meshStandardMaterial color="#0b1a14" metalness={0.82} roughness={0.18} />
      </mesh>

      {/* Top control panel */}
      <mesh position={[0, 0.85, 0.41]}>
        <boxGeometry args={[2.0, 0.38, 0.06]} />
        <meshStandardMaterial color="#0f2018" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Control knob */}
      <mesh position={[0.6, 0.85, 0.45]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.06, 16]} />
        <meshStandardMaterial color="#c9a227" metalness={0.9} roughness={0.1} emissive="#c9a227" emissiveIntensity={0.3} />
      </mesh>

      {/* LED strip */}
      <mesh position={[-0.3, 0.85, 0.45]}>
        <planeGeometry args={[0.5, 0.05]} />
        <meshBasicMaterial color="#4a9eff" />
      </mesh>

      {/* Bottom panel */}
      <mesh position={[0, -0.85, 0.41]}>
        <boxGeometry args={[2.0, 0.32, 0.06]} />
        <meshStandardMaterial color="#0f2018" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Door outer ring (gold) */}
      <mesh position={[0, 0.0, 0.41]}>
        <torusGeometry args={[0.70, 0.075, 16, 48]} />
        <meshStandardMaterial color="#c9a227" metalness={0.95} roughness={0.05} emissive="#c9a227" emissiveIntensity={0.45} />
      </mesh>

      {/* Door glass */}
      <mesh position={[0, 0.0, 0.41]}>
        <circleGeometry args={[0.62, 40]} />
        <meshStandardMaterial color="#0d2820" metalness={0.3} roughness={0.5} transparent opacity={0.82} />
      </mesh>

      {/* Spinning drum group */}
      <group ref={drumRef} position={[0, 0.0, 0.44]}>
        {CLOTH.map((c, i) => <ClothBit key={i} {...c} />)}
        {holePts.map((h, i) => (
          <mesh key={i} position={[Math.cos(h.a) * h.r, Math.sin(h.a) * h.r, 0]}>
            <circleGeometry args={[0.04, 8]} />
            <meshBasicMaterial color="#4a9eff" transparent opacity={0.7} />
          </mesh>
        ))}
      </group>

      {/* Glow */}
      <pointLight position={[0, 0, 1.8]} intensity={0.55} color="#4a9eff" distance={3} decay={2} />
    </>
  )
}
