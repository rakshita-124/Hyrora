import React from 'react'
import './Apply.css'
import Navbar from './Components/Navbar'
import { Link, useLocation } from 'react-router-dom'
import {
  MoveLeft,
  BriefcaseBusiness,
  MapPin,
  Clock,
  Upload
  } from "lucide-react";
import Footer from './Components/Footer'
const Apply = () => {
  const location=useLocation()
  const job = location.state?.job;
  return (
    <div>
      <Navbar/>
      
      {job && (
        <div className='apply-header'>
        <Link to='/jobs' className='back-jobs'> <MoveLeft size={16} />Back to jobs</Link>
        <div className='company-details'>
          <div className='company-logo'>
            {job.initial}
          </div>
          <div>
            <h1>{job.title}</h1>
            <p className='company-namei'><BriefcaseBusiness size={15} color='#6b7280'/>{job.company}</p>
          </div>
        </div>
      

        <div className='job-details'>
          <p className='location-details'><MapPin size={12} color='#6b7280'/>{job.location}-{job.mode}</p>
          <p className='type-detalis'><Clock size={12} color='#6b7280'/>{job.type}</p>
          <p className='salary-details'>{job.salary}</p>
        </div>
       </div>
)}

      <div className='apply-section'>
        <div className="job-form">
          <h1>Your application</h1>
          <p id='para1'>Takes about 2 minutes. Fields marked * are required.</p>

          <p id='para2'>PERSONAL DETAILS</p>
          <div className='personal-details'>
            <div className='full-name'>
              <label>Full name *</label>
              <input type="text" placeholder='Full name' required/>
            </div>

            <div className='email-id'>
              <label>Email *</label>
              <input type="email" placeholder='example@gmail.com' required />
            </div>

            <div className='phone'>
               <label>Phone *</label>
              <input type="tel" placeholder='Phone' required maxLength={10} pattern='[0-9]{10}'/>
            </div>

            <div className='city'>
               <label>Current city *</label>
              <input type="text" placeholder='Current city' required/>
            </div>

          </div>

          <p id='para3'>EXPERIENCE</p>
          
          
            <div className='experience-details'>
              <div>
                <label>Years of experience</label>
              <select className='experience'>
              <option value="">Fresher</option>
              <option value="">1-2 years</option>
              <option value="">3-4 years</option>
              <option value="">5+ years</option>
            </select>
              </div>

              <div className='linkdin'>
                <label htmlFor="">Linkdin/Portfolio</label>
                <input type="text" placeholder='Linkdin/Portfolio' />
               </div>
            </div>

            <div className="resume-field">
              <label className="resume-label">RESUME *</label>
              
              <label htmlFor="resume" className="resume-upload">
                <input type="file" id="resume" accept=".pdf,.doc,.docx" />
                <Upload size={30} color='#673de6' />
                <span>Click to upload your resume</span>
                <small>PDF or DOC, up to 5 MB</small>
              </label>
            </div>


           <p id='para4'>Why are you great fit?.</p>
           <textarea name="" id="" className='text-area' placeholder='Tell about yourself' ></textarea>

           <div className='apply-terms'>
           <div className='agree-terms'> 
            <input type="checkbox" />I agree to share my details with Nimbus Labs
            </div>
            <button className='submit-form'>Submit application</button>
           </div>


          
        </div>
      </div>
      

      <Footer/>
      </div>
    
  )
}

export default Apply
