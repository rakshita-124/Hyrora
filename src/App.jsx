import React from 'react'
import Home from './Home'
import Feature from './Components/Feature'
import Navbar from './Components/Navbar'
import SignUp from  './SignUp'
import About from './Components/About'
import { Routes, Route } from 'react-router-dom'
import Login from './Components/Login'
import Forget from './Components/Forget'
import Jobs from './Jobs'
import Apply from './Apply'
import Dashboard from './Dashboard'
import Profile from './Profile'
const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/feature' element={<Feature/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<SignUp/>}/>
        <Route path='/forget' element={<Forget/>}/>
        <Route path='/jobs' element={<Jobs/>}/>
        <Route path='/apply' element={<Apply/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/profile' element={<Profile/>}/>
      </Routes>
     
    </div>
  )
}

export default App
