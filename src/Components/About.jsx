import React from 'react'
import Navbar from './Navbar'
import './About.css'
import Footer from './Footer'
const About = () => {
  return (
    <div>
      <Navbar/>
      <div className='about'>
        <h1>About Hyrora</h1>
        <p>Hyrora was built to make job hunting less chaotic. Discover roles, save the ones you love, and track every application from one simple dashboard.</p>
      </div>

      <Footer/>
    </div>
  )
}

export default About
