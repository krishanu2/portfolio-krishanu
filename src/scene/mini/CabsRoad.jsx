import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

const CABS = [
  { laneY: -0.45, speed: 1.1, startX: -2.5, len: 0.42, color: '#f3c64a' },
  { laneY: 0.0,  speed: 0.75, startX:  0.5, len: 0.38, color: '#f3c64a' },
  { laneY: 0.45, speed: 1.4, startX: -1.0, len: 0.44, color: '#ffe87a' },
  { laneY: -0.45, speed: 0.9, startX:  2.0, len: 0.40, color: '#c9a227' },
  { laneY: 0.45, speed: 0.65, startX:  1.5, len: 0.36, color: '#f3c64a' },
]

function Cab({ laneY, speed, startX, len, color }) {
  const ref = useRef()
  const x = useRef(startX)

  useFrame((_, dt) => {
    if (!ref.current) return
    x.current += speed * dt * 1.6
    if (x.current > 3.4) x.current = -3.4
    ref.current.position.x = x.current
  })

  return (
    <mesh ref={ref} position={[startX, laneY, 0.06]}>
      <boxGeometry args={[len, 0.18, 0.1]} />
      <meshStandardMaterial color={color} metalness={0.5} roughness={0.35} emissive={color} emissiveIntensity={0.25} />
    </mesh>
  )
}

export default function CabsRoad() {
  const dashes = useMemo(() => {
    const pts = []
    for (let x = -3.2; x <= 3.2; x += 0.72) pts.push(x)
    return pts
  }, [])

  return (
    <>
      <ambientLight intensity={0.55} />
      <pointLight position={[0, 2, 2]} intensity={1.2} color="#ffffff" />

      {/* Road surface */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[7, 1.4]} />
        <meshStandardMaterial color="#0a1510" roughness={0.92} metalness={0.08} />
      </mesh>

      {/* Center line dashes */}
      {dashes.map((x, i) => (
        <mesh key={i} position={[x, 0, 0.002]}>
          <planeGeometry args={[0.3, 0.025]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.45} />
        </mesh>
      ))}

      {/* Road edge lines (gold) */}
      {[-0.68, 0.68].map((y) => (
        <mesh key={y} position={[0, y, 0.002]}>
          <planeGeometry args={[7, 0.03]} />
          <meshBasicMaterial color="#c9a227" transparent opacity={0.65} />
        </mesh>
      ))}

      {/* Lane dividers (subtle) */}
      {[-0.22, 0.22].map((y) => (
        <mesh key={y} position={[0, y, 0.001]}>
          <planeGeometry args={[7, 0.012]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.18} />
        </mesh>
      ))}

      {/* Cabs */}
      {CABS.map((c, i) => <Cab key={i} {...c} />)}

      {/* Ambient road glow */}
      <pointLight position={[0, 0, 1]} intensity={0.28} color="#f3c64a" distance={5} decay={2} />
    </>
  )
}
