import React from 'react'
import './Dashboard_header.css'
import {
  PanelLeft,
  Search,
  MoveRight,
  Sparkles
} from "lucide-react";
import { Link } from 'react-router-dom'
const Dashboard_header = () => {
  return (
    <div>
       <div className="dashboard-header">
            <div className='panelLeft'>
              <div className='dashboard-panelleft'><PanelLeft size={16}/></div>
              <div className='dashboard-para'>
              <p id='dashboard-para1'>HYRORA</p>
              <p id='dashboard-para2'>Overview</p>
              </div>
            </div>
            <div className='dashboard-browse'>
              <Search size={14} /><Link to="/jobs" className='dashboard-browse-link'>Browse jobs</Link>
            </div>
            
          </div>

    </div>
  )
}

export default Dashboard_header
