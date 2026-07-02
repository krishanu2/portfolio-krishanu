import { useRef, useMemo, createRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const NODE_DATA = [
  { radius: 1.15, speed: 0.65,  angle: 0.0,  size: 0.11, color: '#c9a227' },
  { radius: 0.78, speed: -1.05, angle: 2.09, size: 0.095, color: '#4a9eff' },
  { radius: 1.42, speed: 0.48,  angle: 1.05, size: 0.13, color: '#7de8c8' },
  { radius: 0.58, speed: 1.75,  angle: 3.49, size: 0.08, color: '#e0c060' },
  { radius: 1.05, speed: -0.58, angle: 4.19, size: 0.10, color: '#ffffff' },
]

function OrbitalRing({ radius }) {
  const geo = useMemo(() => {
    const pts = Array.from({ length: 65 }, (_, i) => {
      const a = (i / 64) * Math.PI * 2
      return new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0)
    })
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [radius])

  return (
    <primitive object={useMemo(() => new THREE.Line(
      geo,
      new THREE.LineBasicMaterial({ color: '#162a20', transparent: true, opacity: 0.5 })
    ), [geo])} />
  )
}

function ConnectionLine({ nodeRef, color }) {
  const posArr = useMemo(() => new Float32Array([0, 0, 0, 1, 0, 0]), [])
  const line = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(posArr, 3))
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.32 })
    return new THREE.Line(geo, mat)
  }, [])

  useFrame(() => {
    if (!nodeRef.current) return
    const np = nodeRef.current.position
    posArr[3] = np.x
    posArr[4] = np.y
    posArr[5] = np.z
    line.geometry.attributes.position.needsUpdate = true
  })

  return <primitive object={line} />
}

function OrbitalNode({ data, nodeRef }) {
  const angleRef = useRef(data.angle)

  useFrame((_, dt) => {
    if (!nodeRef.current) return
    angleRef.current += data.speed * dt
    const a = angleRef.current
    nodeRef.current.position.set(Math.cos(a) * data.radius, Math.sin(a) * data.radius, 0)
  })

  return (
    <mesh ref={nodeRef} position={[Math.cos(data.angle) * data.radius, Math.sin(data.angle) * data.radius, 0]}>
      <sphereGeometry args={[data.size, 10, 10]} />
      <meshStandardMaterial
        color={data.color}
        emissive={data.color}
        emissiveIntensity={0.75}
        roughness={0.2}
        metalness={0.3}
      />
    </mesh>
  )
}

export default function OrbitingNodes() {
  const nodeRefs = useMemo(() => NODE_DATA.map(() => createRef()), [])

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 0, 3]} intensity={0.9} color="#ffffff" />

      {/* Orbital tracks */}
      {NODE_DATA.map((n, i) => <OrbitalRing key={i} radius={n.radius} />)}

      {/* Hub center */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#c9a227" emissive="#c9a227" emissiveIntensity={0.65} roughness={0.15} metalness={0.5} />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={1.6} color="#c9a227" distance={3} decay={2} />

      {/* Connection lines */}
      {NODE_DATA.map((n, i) => (
        <ConnectionLine key={i} nodeRef={nodeRefs[i]} color={n.color} />
      ))}

      {/* Orbiting nodes */}
      {NODE_DATA.map((n, i) => (
        <OrbitalNode key={i} data={n} nodeRef={nodeRefs[i]} />
      ))}
    </>
  )
}
