import React from 'react'
import {
  Search,
  BriefcaseBusiness,
  Bookmark,
  FileText ,
  AppWindowMac ,
  UserRound,
  MapPin,
  ArrowRight,
  Copyright
} from "lucide-react";
import Navbar from './Navbar';
import './Feature.css';
import Footer from './Footer';
const Feature = () => {
  return (
    <div id="features">
        <Navbar/>
        <div className="feature-header">
            <h5>WHAT WE OFFER</h5>
            <h4>Everything You Need for Your Job Search.</h4>
            <p>Simple tools to help you discover opportunities and stay organized.</p>
        </div>
      <div className="feature-container">
            <div className="search">
                <div className="searchi"><Search  size={24} /></div>
                <h3 className='search-header'>Smart job search</h3>
                <p className='search-msg'>Filter by role, location and job type.</p>
            </div>

            <div className="save">
                <div className="savei"><Bookmark  size={24} /></div>
                <h3 className='save-header'>Save opportunities</h3>
                <p className='save-msg'>Bookmark jobs to revisit anytime.</p>
            </div>

            <div className="track">
                <div className="tracki"><AppWindowMac   size={24} /></div>
                <h3 className='track-header'>Application tracker</h3>
                <p className='track-msg'>Follow every application's status.</p>
            </div>

            <div className="stay">
                <div className="stayi"><FileText  size={24} /></div>
                <h3 className='stay-header'>Stay Organized</h3>
                <p className='stay-msg'>Manage your career journey easily.</p>
            </div>
        </div>
        
        <Footer/>
    </div>
  )
}

export default Feature
