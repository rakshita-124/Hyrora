import React, { useState } from 'react'
import './Signup.css'
import {
  User,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff 
} from "lucide-react";
import { Link, useNavigate } from 'react-router-dom'
const SignUp = () => {
  const[showPassword,setShowPassword]=useState(false);
  const[showConfirmPassword,setShowConfirmPassword]=useState(false)
  const[name,setName]=useState("")
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[confirmPassword,setConfirmPasssword]=useState("")
  

  const navigate=useNavigate();
  const handleSignUp=()=>{
    if(!name || !email || !password || !confirmPassword){
      alert("plz fill in");
      return;
    }
    if(password != confirmPassword){
      alert("password not matching");
      return;
    }

    navigate("/login")
  }
  return (
    <div>
      <div className="signup-page">
        <div className="signup-card">
        <img src="hyrora.png" alt=""  className='signup-img'/>
        <h3>Create Your Account</h3>
        <p>Join Hyrora and start your career journey.</p>

        <div className='signup-user'>
          <User size={30} color='black' className='useri'/>
          <input type="text" placeholder='Full Name' value={name} onChange={(e)=>{setName(e.target.value)}} />
        </div>
        <div className='signup-email'>
          <Mail size={30} className='emaili'/>
          <input type="email" placeholder='Email Address' value={email} onChange={(e)=>{setEmail(e.target.value)}} />
        </div>

        <div className='signup-pass'>
          <LockKeyhole size={30} className='passi' />
          <input type={showPassword ? "text" : "password"} placeholder='Password' value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
        </div>

        <div className='signup-confpass'>
          <LockKeyhole size={30} className='confpassi' />
          <input type={showConfirmPassword ? "text" : "password"} placeholder='Confirm Password' value={confirmPassword} onChange={(e)=>{setConfirmPasssword(e.target.value)}} />
           <button
            type="button"
            className="toggle-password"
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
          >
            {showConfirmPassword ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
        </div>

        <button className='signup-btn' onClick={handleSignUp}>Sign Up</button>
       
          <p className='check-login'>Already have an account? <Link to="/login" id='link-login'>Login</Link></p>
        
      </div> 
      </div>
    </div>
  )
}

export default SignUp
