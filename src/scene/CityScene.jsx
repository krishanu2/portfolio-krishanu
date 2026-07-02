import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { deviceProfile } from '../utils/scrollProgress'

function seededRandom(seed) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

const CORRIDOR_HALF_WIDTH = 15
const FIELD_X = 48
const FIELD_Z_START = 10
const FIELD_Z_END = -680

const HERO_BUILDING = { x: -19, z: -70, height: 46, width: 6, depth: 6 }

function buildLayout(count) {
  const rand = seededRandom(42)
  const items = []
  for (let i = 0; i < count; i++) {
    const side = rand() > 0.5 ? 1 : -1
    const x = side * (CORRIDOR_HALF_WIDTH + rand() * (FIELD_X - CORRIDOR_HALF_WIDTH))
    const z = FIELD_Z_START + rand() * (FIELD_Z_END - FIELD_Z_START)
    const height = 8 + rand() * 38
    const width = 4 + rand() * 6
    const depth = 4 + rand() * 6
    items.push({ x, z, height, width, depth })
  }
  items.push(HERO_BUILDING)
  return items
}

export default function CityScene() {
  const meshRef = useRef(null)
  const materialRef = useRef(null)
  const layout = useMemo(() => buildLayout(deviceProfile.lowPower ? 70 : 130), [])

  useLayoutEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return
    const dummy = new THREE.Object3D()
    const color = new THREE.Color()
    layout.forEach((b, i) => {
      dummy.position.set(b.x, b.height / 2, b.z)
      dummy.scale.set(b.width, b.height, b.depth)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
      const shade = 0.5 + Math.random() * 0.5
      color.setRGB(0.04 * shade, 0.07 * shade, 0.06 * shade)
      mesh.setColorAt(i, color)
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [layout])

  return (
    <group>
      <instancedMesh ref={meshRef} args={[undefined, undefined, layout.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial ref={materialRef} color="#0d130f" roughness={0.9} metalness={0.05} />
      </instancedMesh>

      <mesh position={[HERO_BUILDING.x, HERO_BUILDING.height * 0.62, HERO_BUILDING.z + HERO_BUILDING.depth / 2 + 0.05]}>
        <planeGeometry args={[1.8, 2.4]} />
        <meshBasicMaterial color="#f3c64a" toneMapped={false} />
      </mesh>

      <mesh position={[0, -0.05, FIELD_Z_END / 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[400, 900]} />
        <meshStandardMaterial color="#070a08" roughness={1} metalness={0} />
      </mesh>
    </group>
  )
}

export { FIELD_Z_END, HERO_BUILDING }
