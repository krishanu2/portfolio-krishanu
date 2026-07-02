import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

const BAR_DATA = [
  { x: -1.75, targetH: 0.9,  color: '#c9a227', label: 'Q1' },
  { x: -1.05, targetH: 1.35, color: '#c9a227', label: 'Q2' },
  { x: -0.35, targetH: 1.10, color: '#f3c64a', label: 'Q3' },
  { x:  0.35, targetH: 1.65, color: '#f3c64a', label: 'Q4' },
  { x:  1.05, targetH: 1.45, color: '#ffe87a', label: 'Q5' },
  { x:  1.75, targetH: 1.85, color: '#ffe87a', label: 'Q6' },
]

const BAR_W = 0.45

function Bar({ x, targetH, color }) {
  const ref = useRef()
  const h = useRef(0)

  useFrame((_, dt) => {
    if (!ref.current) return
    h.current += (targetH - h.current) * Math.min(dt * 2.5, 1)
    const cur = h.current
    ref.current.scale.y = cur
    ref.current.position.y = -0.9 + cur * 0.5
  })

  return (
    <group>
      {/* Bar */}
      <mesh ref={ref} position={[x, -0.9, 0]} scale={[1, 0, 1]}>
        <boxGeometry args={[BAR_W, 1, 0.12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.22} roughness={0.4} metalness={0.3} />
      </mesh>
      {/* Top glow cap */}
      <mesh position={[x, -0.9 + targetH - 0.04, 0.07]}>
        <planeGeometry args={[BAR_W + 0.04, 0.04]} />
        <meshBasicMaterial color={color} transparent opacity={0.55} />
      </mesh>
    </group>
  )
}

export default function RisingBars() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 2, 3]} intensity={1.2} color="#ffffff" />
      <pointLight position={[0, 0, 1.5]} intensity={0.5} color="#c9a227" distance={4} decay={2} />

      {/* Base floor */}
      <mesh position={[0, -1.0, 0]}>
        <planeGeometry args={[4.5, 0.04]} />
        <meshBasicMaterial color="#c9a227" transparent opacity={0.5} />
      </mesh>

      {/* Y axis */}
      <mesh position={[-2.2, -0.1, 0]}>
        <planeGeometry args={[0.018, 2.2]} />
        <meshBasicMaterial color="#1a3a2a" transparent opacity={0.6} />
      </mesh>

      {/* Grid lines */}
      {[0, 0.5, 1.0, 1.5].map((y, i) => (
        <mesh key={i} position={[0, -1.0 + y + 0.25, -0.01]}>
          <planeGeometry args={[4.2, 0.01]} />
          <meshBasicMaterial color="#1a3a2a" transparent opacity={0.45} />
        </mesh>
      ))}

      {BAR_DATA.map((b) => <Bar key={b.x} {...b} />)}

      {/* +15% annotation */}
      <mesh position={[1.75, 0.96, 0.15]}>
        <planeGeometry args={[0.45, 0.14]} />
        <meshBasicMaterial color="#c9a227" transparent opacity={0.18} />
      </mesh>
    </>
  )
}
