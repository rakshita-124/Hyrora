import React, { useState } from 'react'
import './Login.css'
import {
  User,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff
} from "lucide-react";
import { Link, useNavigate } from 'react-router-dom'
const Login = () => {
    const[showPassword,setShowPassword]=useState(false);
    const[showConfirmPassword,setShowConfirmPassword]=useState(false)

    const navigate=useNavigate();

    const handleLogin=(e)=>{
      e.preventDefault();

      navigate('/dashboard');
    }

  return (
    <div>
      <div className="login-page">
        <div className="login-card">
        <img src="hyrora.png" alt=""  className='login-img'/>
        <h3>Welcome Back!</h3>
        <p>Login to continue your job search.</p>

    
        <div className='login-email'>
          <Mail size={30} className='log-emaili'/>
          <input type="email" placeholder='Email Address' />
        </div>

        <div className='login-pass'>
          <LockKeyhole size={30} className='log-passi' />
          <input type={showPassword ? "text" : "password"} placeholder='Password' />
          <button
            type="button"
            className="log-toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
        </div>

        <div className='forget-password'>
            <label id='checkbox'>
                <input type="checkbox" />
                Remember me
            </label>
            <Link to="/forget" className='forgetpass-btn'>Forget Password?</Link>
        </div>
        <button className='login-btn' onClick={handleLogin}>Login</button>
        <p className='or'>OR</p>

        <button className='google-btn'>
            <img src="google.png" alt=""  className='google-img'/>
            <span>Login with Google</span>
        </button>
       
        
        <p className='check-signup'>Don't have an account? <Link to="/signup" id='link-signup'>Sign Up</Link></p>
        
      </div> 
      </div>
    </div>
  )
}

export default Login
