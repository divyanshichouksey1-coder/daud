import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Founders from './components/Founders'
import LogoMarquee from './components/LogoMarquee'
import Events from './components/Events'
import TaglineSections from './components/TaglineSections'
import DaudRunner from './components/DaudRunner'
import JoinForm from './components/JoinForm'

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar onJoinClick={() => setIsFormOpen(true)} />
      <div id="home" className="scroll-mt-20 sm:scroll-mt-24">
        <Hero onJoinClick={() => setIsFormOpen(true)} />
      </div>
      <div id="founders" className="scroll-mt-20 sm:scroll-mt-24">
        <Founders />
      </div>
      <LogoMarquee />
      <div id="events" className="scroll-mt-20 sm:scroll-mt-24">
        <Events />
      </div>
      <TaglineSections />
      <div id="game" className="scroll-mt-20 sm:scroll-mt-24">
        <DaudRunner />
      </div>
      <JoinForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  )
}

export default App
