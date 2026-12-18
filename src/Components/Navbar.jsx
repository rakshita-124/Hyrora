import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
       <div className="nav">
        <div className="nav-link">
            <Link to="/"> 
            <img src="hyrora.png" alt="Hyrora" />
            </Link>
            <Link to="/">Home</Link>
            <Link to="/feature">Features</Link>
            <Link to="/about">About</Link>
    
        </div>
                  
                  <div className='form'>
                      <Link to="/login" className='login'>Login</Link>
                      <Link to="/signup" className='signup'>Sign Up</Link>
                  </div>
              </div>
    </div>
  )
}

export default Navbar
