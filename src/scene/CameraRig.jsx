import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from '../utils/scrollProgress'

const CONTROL_POINTS = [
  [0, 42, 70],
  [1, 36, -20],
  [1.5, 26, -140],
  [-1, 16, -290],
  [0.5, 8, -450],
  [0, 4, -600],
  [0, 2.4, -650],
]

export default function CameraRig() {
  const { camera } = useThree()
  const dampedProgress = useRef(0)

  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(CONTROL_POINTS.map((p) => new THREE.Vector3(...p))),
    []
  )

  useFrame((_, delta) => {
    const target = scrollState.value
    const damp = scrollState.reducedMotion ? 1 : 1 - Math.pow(0.001, delta)
    dampedProgress.current += (target - dampedProgress.current) * Math.min(1, damp)
    const t = THREE.MathUtils.clamp(dampedProgress.current, 0, 1)

    const pos = curve.getPointAt(t)
    const lookAhead = curve.getPointAt(Math.min(1, t + 0.04)).clone()
    lookAhead.y += THREE.MathUtils.lerp(9, 1, t)

    camera.position.copy(pos)
    camera.lookAt(lookAhead)
  })

  return null
}
