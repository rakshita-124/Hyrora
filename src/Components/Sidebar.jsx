import React from 'react'
import './Sidebar.css'
import {
  LayoutDashboard,
  Send,
  Bookmark,
  User,
  PanelLeft,
  Search
} from "lucide-react";
import { Link } from 'react-router-dom'
const Sidebar = () => {
  return (
    <div>
      <div className="sidebar">
                  <div className='image'>
                      <div className='dashboard-logo'>
                        <p className='H-logo'>H</p>
                        <h3 className='logo-name'>Hyrora</h3>
                      </div>
                      <p className='candidate-board'>Candidate dashboard</p>
                  </div>
      
                  <div className='sidebar-options'>
                      <p className='your-search'>Your search</p>
                      <div className='overview'>
                        <LayoutDashboard size={16} id='overview-icon' />
                        <Link className='sidebar-link' to='/dashboard'>Overview</Link>
                      </div>
                      <div className='applications'><Send size={16}  id='application-icon'/><Link className='sidebar-link'>Applications</Link></div>
                      <div className='saved-jobs'><Bookmark size={16}  id='saved-icon'/><Link className='sidebar-link'>Saved Jobs</Link></div>
                      <div className='profile'><User size={16}  id='profile-icon'/><Link className='sidebar-link' to="/profile">Profile</Link></div>
                  </div>
      
      
              </div>
    </div>
  )
}

export default Sidebar
