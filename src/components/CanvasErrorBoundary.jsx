import { Component } from 'react'

// React error boundaries must be class components — no hook equivalent exists.
// Scoped narrowly around <Canvas> trees so a WebGL/R3F error (e.g. an invalid
// geometry, a lost context) only drops that one 3D scene instead of taking
// down the whole page, which is what happened with no boundary in place.
export default class CanvasErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('[CanvasErrorBoundary] 3D scene crashed, falling back:', error)
  }

  render() {
    if (this.state.hasError) return this.props.fallback ?? null
    return this.props.children
  }
}
