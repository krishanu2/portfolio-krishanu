import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from '../utils/scrollProgress'
import { SKY_NIGHT, SKY_DAWN, lerpColorRGB01 } from '../utils/theme'

const VERTEX = /* glsl */ `
  varying vec3 vWorldPosition;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`

const FRAGMENT = /* glsl */ `
  varying vec3 vWorldPosition;
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  void main() {
    float h = normalize(vWorldPosition).y;
    float t = smoothstep(-0.05, 0.55, h);
    vec3 color = mix(uHorizon, uTop, t);
    gl_FragColor = vec4(color, 1.0);
  }
`

export default function Sky() {
  const materialRef = useRef(null)

  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color(SKY_NIGHT.top) },
      uHorizon: { value: new THREE.Color(SKY_NIGHT.horizon) },
    }),
    []
  )

  useFrame(() => {
    const t = scrollState.value
    const top = lerpColorRGB01(SKY_NIGHT.top, SKY_DAWN.top, t)
    const horizon = lerpColorRGB01(SKY_NIGHT.horizon, SKY_DAWN.horizon, t)
    uniforms.uTop.value.setRGB(...top)
    uniforms.uHorizon.value.setRGB(...horizon)
  })

  return (
    <mesh scale={[1, 1, 1]}>
      <sphereGeometry args={[850, 32, 16]} />
      <shaderMaterial
        ref={materialRef}
        side={THREE.BackSide}
        depthWrite={false}
        vertexShader={VERTEX}
        fragmentShader={FRAGMENT}
        uniforms={uniforms}
      />
    </mesh>
  )
}
