import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Components/Navbar'
import {
  Search,
  MapPin,
  UserPlus,
  Bookmark,
  Send 
  } from "lucide-react";
import Footer from './Components/Footer';

const Home = () => {
  return (
    <div>
      <div className="home-page">
        <Navbar/>

        <div className="hero-section">
            <div className="left">
                <p className='msg'>YOUR CAREER JOURNEY STARTS HERE</p>
                <h1 className='header'>Find Your Next <span>Opportunity.</span> </h1>
                <p className='discover-msg'>Discover jobs, save opportunities, and track every application—all in one place.</p>
                <div className="btns">
                    <div className="search-job">
                    <Search size={16}/>
                    <input type="text" placeholder='Job title or keyword' />
                    </div>
                    <div className="search-city">
                        <MapPin size={16} />
                    <input type="text" placeholder='City or remote' />
                    </div>
                    <button className='search-btn'>Search</button>
                </div>
                <Link to="/jobs" className="explore-jobs-btn">Explore Jobs</Link>
            </div>
            <div className="right">
                <img src="img3.png" alt="" />
                

            </div>
        </div>

        <div className="footer">
            <div className="live-jobs">
                <h3>12K+</h3>
                <h4>Live jobs</h4>

            </div>
            <div className="company-hiring">
                <h3>3000+</h3>
                <h4>Companies hiring</h4>

            </div>
            <div className="job-seeker">
                <h3>80K+</h3>
                <h4>Job seekers</h4>

            </div>

            <div className="faster-tracking">
                <h3>94%</h3>
                <h4>Faster tracking</h4>

            </div>
        </div>
        
        <div className='work-process'>
            
            <h5>Simple Process</h5>
            <h3>How Hyrora works</h3>
            <p>From search to offer in four easy steps.</p>
            
            

            <div className='home-cards'>
            <div className='profile-card'>
                <div className="home-profilei"><UserPlus size={30} color='#ffffff' /></div>
                <h5>Create your profile</h5>
                <p>Sign up in seconds and tell us what you're looking for.</p>
            </div>

            <div className='search-card'>
                <div className="home-searchi"><Search size={25} color='#ffffff'/></div>
                <h5>Discover jobs</h5>
                <p>Search and filter roles that match your skills.</p>
            </div>

            <div className='save-card'>
                <div className="home-savei"><Bookmark size={25} color='#ffffff'/></div>
                <h5>Save & apply</h5>
                <p>Bookmark favourites and apply when you're ready.</p>
            </div>

            <div className='send-card'>
                <div className="home-sendi"><Send size={25} color='#ffffff' /></div>
                <h5>Track progress</h5>
                <p>See every application's status on one board.</p>
            </div>
            </div>
        </div>

        <Footer/>
      </div>
    </div>
  )
}

export default Home
