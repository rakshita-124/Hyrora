import React from 'react'
import './Dashboard.css'
import {
  PanelLeft,
  Search,
  MoveRight,
  Sparkles
} from "lucide-react";
import { Link } from 'react-router-dom'
import Sidebar from './Components/Sidebar';
import Dashboard_header from './Components/Dashboard_header';

const Dashboard = () => {
  const stages=[
    { name: "Applied", count: 0, progress: 0, color: "#7c3aed" },
  { name: "In review", count: 0, progress: 0, color: "#7c3aed" },
  { name: "Interview", count: 1, progress: 50, color: "#d97706" },
  { name: "Offer", count: 1, progress: 50, color: "#059669" },
  { name: "Closed", count: 0, progress: 0, color: "#7c3aed" },
  ];

  const applications=[
    {company:'Quantra', location:'Pune-On-site',date:'applied 28 Oct',role:'Data Analyst',status:'offer'},
    {company:'Nimbus Labs',location:'Bengaluru-Hybrid',date:'applied 28 Oct',role:'Frontend Developer',status:'interview'}
  ];
  return (
    <div>
      <div className="dashboard">
        <Sidebar/>
        <div className="dashboard-content">
          {/* <div className="dashboard-header">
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
            
          </div> */}
          <Dashboard_header/>

          <div className='dashboard-container'>
            <p className='user-greeting'>Good afternoon, Rakshita</p>
            <h1 className='search-stands'>Here's where your search stands</h1>
            <p className='application-details'>2 applications sent · 1 still in play · 1 saved</p>

            <div className='dashboard-cards'>
              <Link className='dashboard-card1'>
                <p className='appl-num'>2</p>
                <p className='appl-name'>Applications</p>
                <p className='sent'>Sent through Hyrora</p>
              </Link>

              <Link className='dashboard-card2'>
                <p className='appl-num'>1</p>
                <p className='appl-name'>In progress</p>
                <p className='sent'>In review or interview</p>
              </Link>

              <Link className='dashboard-card3'>
                <p className='appl-num'>1</p>
                <p className='appl-name'>Offers</p>
                <p className='sent'>Time to decide</p>
              </Link>

              <Link className='dashboard-card4'>
                <p className='appl-num'>2</p>
                <p className='appl-name'>Savde jobs</p>
                <p className='sent'>kept for later</p>
              </Link>
            </div>

            <div className='application-range'>
              
              <div className='application-left'>
                
                <div className='pipeline-header'>
                  <h3>Your pipeline</h3>
                  <a href="/application">All Applications</a>
                </div>

                 {stages.map((stage)=>(
                  <div key={stage.name} className='pipeline-cards'>
                  <div className="pipeline-stage">
                  <div className="stage-info">
                    <span>{stage.name}</span>
                    <span>{stage.count}</span>
                  </div>

                  <div className="progress-track">
                    <div className="progress-fill"
                      style={{
                        width: `${stage.progress}%`,
                        backgroundColor: stage.color,
                      }}>
                    </div>
                  </div>

                </div>
                </div>
                 ))}
                
              </div>
              <div className='application-right'>
                <h3>Profile strength</h3>
                <p className='profile-msg'>A full profile fills every application form for you.</p>
                <div className='profile-strength'>
                    <div className="profile-track">
                      <div className="profile-fill"></div>
                    </div>
                    <p className='profile-perc'>100%</p>
                </div>
                
                <div className='review-profile'>
                  <Link className='review-link'>Review profile</Link><MoveRight size={15} />
                </div><br />
                <div className='sparkle'>
                  <Sparkles size={16} color='#673de6' /><p>Next step</p>
                </div>
                <p className='prepare'>Prep for your live conversations and keep saving new roles.</p>
              </div>
            </div>

            <h3 className='recent-header'>Recent applications</h3>
            {applications.map((application)=>(
              <div className='recent-application' key={application.company}>
              
              <div className='recent-data'>
                <div className='recent-company-detail'>
                <p className='recent-company-logo'>{application.company.charAt(0)}</p>
                <div className='recent-role-location'>
                  <h4>{application.role}</h4>
                  <p>{application.company}-{application.location} {application.date}</p>
                </div>
              </div>

              <div className={`recent-status ${application.status.toLowerCase().replace(" ", "-")}`}>
               <p> {application.status}</p>
              </div>
              </div>
            </div>


            ))}
            

          </div>

          
        </div>
      </div>
    </div>
  )
}

export default Dashboard
