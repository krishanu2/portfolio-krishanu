import NightFlightController from './components/NightFlightController'
import SceneCanvas from './scene/SceneCanvas'
import CustomCursor from './components/CustomCursor'
import FlightHUD from './components/FlightHUD'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Funnel from './components/Funnel'
import Journey from './components/Journey'
import ProductLab from './components/ProductLab'
import KnowledgeBase from './components/KnowledgeBase'
import Contact from './components/Contact'

function App() {
  return (
    <>
      <NightFlightController />
      <SceneCanvas />
      <CustomCursor />
      <FlightHUD />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Funnel />
        <Journey />
        <ProductLab />
        <KnowledgeBase />
        <Contact />
      </main>
    </>
  )
}

export default App
