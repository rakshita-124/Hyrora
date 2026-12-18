import React from 'react'
import './Forget.css'
import {
  Mail,
  LockKeyhole
} from "lucide-react";
import { Link } from 'react-router-dom'
const Forget = () => {
  return (
    <div>
       <div className="forget-page">
        <div className="forget-card">
        <div>
            <img src="hyrora.png" alt=""  className='forget-img'/>
            
            <div className='lock-icon'>
                <LockKeyhole size={20}/>
            </div>
        <h3>Forgot Password?</h3>
        <p>Enter your registered email address to reset your password.</p>

    
        <div className='forget-email'>
          <Mail size={30} className='forget-emaili'/>
          <input type="email" placeholder='Email Address' />
        </div>
        </div>

        <button className='reset-btn'>Send Reset Link</button>
       <br />
        <button className='back-login'>
            <Link to='/login'id='back-login1' >Back to login</Link>
        </button>
        
      </div> 
      </div>
    </div>
  )
}

export default Forget
