import { Suspense, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { deviceProfile } from '../utils/scrollProgress'
import CanvasErrorBoundary from '../components/CanvasErrorBoundary'
import CameraRig from './CameraRig'
import Sky from './Sky'
import Stars from './Stars'
import Sun from './Sun'
import Lights from './Lights'
import FogController from './FogController'
import CityScene from './CityScene'

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')))
  } catch {
    return false
  }
}

export default function SceneCanvas() {
  const webglOk = useMemo(supportsWebGL, [])

  if (!webglOk) {
    return (
      <div
        className="fixed inset-0 -z-10"
        style={{
          background: 'linear-gradient(to bottom, var(--bg-primary), var(--bg-surface))',
        }}
        aria-hidden="true"
      />
    )
  }

  const gradientFallback = (
    <div
      className="fixed inset-0 -z-10"
      style={{ background: 'linear-gradient(to bottom, var(--bg-primary), var(--bg-surface))' }}
      aria-hidden="true"
    />
  )

  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <CanvasErrorBoundary fallback={gradientFallback}>
        <Canvas
          dpr={deviceProfile.lowPower ? [1, 1.2] : [1, 2]}
          camera={{ fov: 55, near: 0.5, far: 1200, position: [0, 42, 70] }}
          gl={{ antialias: !deviceProfile.lowPower }}
        >
          <Suspense fallback={null}>
            <Sky />
            <Stars />
            <Sun />
            <Lights />
            <FogController />
            <CityScene />
            <CameraRig />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  )
}
