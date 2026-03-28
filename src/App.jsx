import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Skill from './components/Skill'
import Projects from './components/Projects'
import Contact from './components/Contact'
import { useEffect } from 'react'
import Aos from 'aos'

const App = () => {
  useEffect(() => {
    Aos.init({ duration: 800, once: true });
  }, []);

  return (
    <>
      <div className='bg-gray-900'>
      <Home />
      <About />
      <Skill />
      <Projects />
      <Contact />
      </div>
    </>
  )
}

export default App