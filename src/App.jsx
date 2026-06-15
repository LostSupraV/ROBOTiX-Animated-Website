import React from 'react'
import Hero from './Components/Hero'
import About from './Components/About'
import Features from './Components/Features'
import Leaders from './Components/Leaders'
import Alumuni from './Components/Alumuni'
import Contact from './Components/Contact'
import Footer from './Components/footer'
import Navbar from './Components/Navbar'

const App = () => {
  return (
    <main>
      <Navbar/>
      <Hero/>
      <About/>
      <Features/>
      <Leaders/>
      <Alumuni/>
      <Contact/>
      <Footer/>
      {/* <div className="h-screen"></div> */}
    </main>
  )
}

export default App
