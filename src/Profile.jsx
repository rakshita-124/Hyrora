import React, { useRef } from 'react'
import Sidebar from './Components/Sidebar'
import './Profile.css'
import Dashboard_header from './Components/Dashboard_header'
import {
 Pen,
 Camera,
 GraduationCap,
 BriefcaseBusiness,
 CodeXml,
 User,
 FileSliders,
 Upload
} from "lucide-react";
const Profile = () => {
  const resumeRef=useRef(null)
  return (
    <div>
        <Sidebar/>
        <Dashboard_header/>
      <div className='profile-content'>
        
        <div className='profile-container'>

            <div className="profile-header">
              <div>
              <h2>My Profile</h2>
              <p className='manage-profile'>Manage your professional identity</p>
            </div>
            <div className='edit-icon'>
              <Pen size={16} />
              <button className='edit-btn'>Edit Button</button>
            </div>
            </div>

            <div className='profile-details'>
              <div className='person-deatils'>
              <div className='person-name'>
                <p className='person-logo'>R</p>
                <div className='profile-location'>
                  <h2>Rakshita Rodagi</h2>
                  <p>Aspiring Software Developer</p>
                  <p>Bangalore, India</p>
                </div>
              </div>
              <div>
                <Camera size={20} color='#673de6' />
              </div>
            </div>

            <div className='digital-details'>
              <div>
                <span>Email</span>
                <p>rakshita@gmail.com</p>
              </div>
              <div>
                <span>Phone</span>
                <p>+91 7234567892</p>
              </div>
            </div>
            </div>

            <div className='profesional-details'>
              <div className='education-details'>
                <GraduationCap size={25} color='#673de6'/>
                <h2>Education</h2>
                <p>Bachelor of Engineering</p>
                <p>Information Science & Engineering</p>
                <p>Cambridge Institute of Technology(2023-2027)</p>
              </div>
              <div className='experience-deatils'>
                <BriefcaseBusiness size={23} color='#673de6'/>
                <h2>Experience</h2>
                <p>Fresher</p>
                <p>Looking for internship opportunities</p>
              </div>
            </div>

            <div className='skill-deatils'>
              <div className='skill-tag'>
                <CodeXml size={25} color='#673de6'/>
                <h2>Skills</h2>
              </div>
              <span className='skill-name'>HTML</span>
            </div>


            
            <div className='about-me'>
              <div className='about-user'>
                <User size={25} color='#673de6'/>
                <h2>About Me</h2>
              </div>
              <p>Write a short introduction about yourself, your interests and career goals.</p>
            </div>

             <div className='profile-resume-deatils'>
              <div className='profile-resume-label'>
                <FileSliders size={25}  color='#673de6'/>
      
                <div className='profile-resume-upload'>
                  <h2>Resume</h2>
                  <p>Upload your resume so employers can learn more about you.</p>
                </div>
              </div>

              <div>
                <input type="file" id="resume" accept=".pdf,.doc,.docx" ref={resumeRef} style={{ display: 'none' }}/>
                <Upload size={30} color="#673de6" style={{ cursor: 'pointer' }} onClick={() => resumeRef.current.click()}/>
              </div>
              
            </div>




        </div>

      </div>
    </div>
  )
}

export default Profile
