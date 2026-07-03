import { useEffect, useRef, useState, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import CanvasErrorBoundary from './CanvasErrorBoundary'

export default function MiniScene({ children, cameraPos = [0, 0, 5], fov = 45, className = '', style }) {
  const ref = useRef(null)
  const [mounted, setMounted] = useState(false)
  const camera = useMemo(() => ({ fov, near: 0.1, far: 100, position: cameraPos }), [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setMounted(true); obs.disconnect() } },
      { threshold: 0.05 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`} style={style}>
      {mounted ? (
        <CanvasErrorBoundary fallback={<div className="w-full h-full" style={{ background: 'rgba(13,20,16,0.4)' }} />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={camera}
            gl={{ antialias: true, alpha: true }}
            style={{ background: 'transparent', display: 'block', width: '100%', height: '100%' }}
          >
            {children}
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        <div className="w-full h-full" style={{ background: 'rgba(13,20,16,0.4)' }} />
      )}
    </div>
  )
}
