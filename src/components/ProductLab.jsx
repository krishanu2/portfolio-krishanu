import { useEffect, useState } from 'react'
import FadeUp from './FadeUp'
import ChapterMarker from './ChapterMarker'
import ProductRail from './ProductRail'
import ProjectCardInner from './ProjectCard'
import { scrollState, deviceProfile } from '../utils/scrollProgress'
import { PROJECTS } from '../data/projects'

function ProjectCard({ p, i }) {
  return (
    <FadeUp delay={i * 0.1}>
      <ProjectCardInner p={p} />
    </FadeUp>
  )
}

export default function ProductLab() {
  const [useRail, setUseRail] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const evaluate = () => {
      setUseRail(mq.matches && !scrollState.reducedMotion && !deviceProfile.lowPower)
    }
    evaluate()
    mq.addEventListener('change', evaluate)
    return () => mq.removeEventListener('change', evaluate)
  }, [])

  return (
    <section className="max-w-[1100px] mx-auto px-6 py-28 md:py-36">
      <ChapterMarker index="05" title="Product Lab" />

      <FadeUp>
        <h2 className="type-h2 uppercase" style={{ color: 'var(--text-primary)' }}>
          What I Build
        </h2>
        <p className="mt-3 max-w-xl text-base md:text-lg" style={{ color: 'var(--text-muted)' }}>
          Side projects that started as "let me try this" and ended up being the clearest proof I have
          of what I can do. {useRail ? 'Scroll to explore, click any card for depth.' : 'Click any card for depth.'}
        </p>
      </FadeUp>

      {useRail ? (
        <ProductRail projects={PROJECTS} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} />
          ))}
        </div>
      )}
    </section>
  )
}
