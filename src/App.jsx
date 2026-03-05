import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Card from './components/Cards/Card'
import CardStack from './components/Cards/CardStack'
import Gallery from './components/Gallery'
import AboutUs from './components/AboutUs'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import ContactUs from './components/ContactUs'
import PopUp from './components/PopUp'
import Projects from './components/Projects'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <section id="Home" name="Home">
        <Hero />
      </section>
      <section id="About-Us" name="About-Us">
        <AboutUs />
      </section>
      <section id="Services" name="Services">
        <Services />
      </section>
      <section id="Projects" name="Projects">
        <Gallery />
      </section>
      <section id="Why-Us" name="Why-Us">
        <WhyUs />
      </section>
      <section id="Contact-Us" name="Contact-Us">
        <ContactUs />
      </section>
      

      
    </>
  )
}

export default App
