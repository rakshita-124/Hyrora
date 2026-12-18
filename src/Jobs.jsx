import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import {
  Search,
  MapPin,
  SlidersHorizontal,
  Bookmark,
  Clock,
  BriefcaseBusiness,
  IndianRupee
  } from "lucide-react";
  import './Jobs.css'
import { Link, useNavigate } from 'react-router-dom';

const jobListings = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'Nimbus Labs',
    location: 'Bengaluru',
    mode: 'Hybrid',
    type: 'Full-time',
    salary: '₹12–18 LPA',
    initial: 'N'
  },
  {
    id: 2,
    title: 'Product Designer',
    company: 'Pixelcraft',
    location: 'Remote',
    mode: 'Remote',
    type: 'Full-time',
    salary: '₹10–15 LPA',
    initial: 'P'
  },
  {
    id: 3,
    title: 'Data Analyst',
    company: 'Quantra',
    location: 'Pune',
    mode: 'On-site',
    type: 'Full-time',
    salary: '₹8–12 LPA',
    initial: 'Q'
  },
  {
    id: 4,
    title: 'Marketing Intern',
    company: 'Brightside',
    location: 'Mumbai',
    mode: 'Hybrid',
    type: 'Internship',
    salary: '₹25K/month',
    initial: 'B'
  },
  {
    id: 5,
    title: 'Backend Engineer',
    company: 'Stackly',
    location: 'Hyderabad',
    mode: 'Remote',
    type: 'Full-time',
    salary: '₹15–22 LPA',
    initial: 'S'
  },
  {
    id: 6,
    title: 'HR Executive',
    company: 'PeopleFirst',
    location: 'Delhi',
    mode: 'On-site',
    type: 'Full-time',
    salary: '₹5–7 LPA',
    initial: 'P'
  },
  {
    id: 7,
    title: 'UI/UX Designer',
    company: 'DesignVerse',
    location: 'Bengaluru',
    mode: 'Hybrid',
    type: 'Full-time',
    salary: '₹8–14 LPA',
    initial: 'D'
  },
  {
    id: 8,
    title: 'Software Engineer',
    company: 'TechNova',
    location: 'Chennai',
    mode: 'Remote',
    type: 'Full-time',
    salary: '₹12–20 LPA',
    initial: 'T'
  },
  {
    id: 9,
    title: 'Full Stack Developer',
    company: 'CodeNest',
    location: 'Noida',
    mode: 'Hybrid',
    type: 'Full-time',
    salary: '₹18–28 LPA',
    initial: 'C'
  }
];

const Jobs = () => {
  const[data,setData]=useState("")
  const[city,setCity]=useState("")

  const[searchData,setSearchData]=useState("")
  const[searchCity,setSearchCity]=useState("")

  const[jobType,setJobType]=useState("")
  const[sortBy,setSortBy]=useState("relevant")

  const navigate=useNavigate()
  
  
  let filterJob=jobListings.filter((job)=>{
    
    const matchTitle=job.title.toLowerCase().includes(data.trim() === "" ? "" :searchData) ;
    const matchCity=job.location.toLowerCase().includes(city.trim() === "" ? "" :searchCity);

    const matchType =
      jobType === "" || job.type === jobType;

    return matchTitle && matchCity && matchType;
  }).sort((a, b) => {
    if (sortBy === "title") {
      return a.title.localeCompare(b.title);
    }

    if (sortBy === "company") {
      return a.company.localeCompare(b.company);
    }

    return 0;
  });
  return (
    <div>
      <Navbar/>

      <div className='find-jobs'>
        <h5>YOUR NEXT OPPORTUNITY</h5>
        <h2>Find a job that <span>fits your future.</span></h2>
        <p>Explore opportunities, discover new careers, and take the next step in your journey</p>
        <div className="input-field">
          <div className="jobs-search">
            <Search size={16}/>
            <input type="text" placeholder='Job title or keyword' value={data} onChange={(e)=>{
              setData(e.target.value)
            }} />
          </div>
          <div className="city-search">
              <MapPin size={16} />
              <input type="text" placeholder='City or remote' value={city} onChange={(e)=>{
                setCity(e.target.value)
              }} />
          </div>
              <button className='btn-search' onClick={()=>{
                setSearchData(data.trim().toLowerCase());
                setSearchCity(city.trim().toLowerCase());
              }}>Search</button>
        </div>
      </div>
    <div className='job-container'>
      <div className="explore-jobs">
        <h1>Explore All Jobs</h1>
        <div className='job-lenght'>
          <p>Discover opportunities that match your skills.</p>
          <p className='num-job'>{jobListings.length} jobs found</p>
        </div>

        <div className='job-selection'>
          <div className='job-filter'>
            <SlidersHorizontal size={13} />
            <p>Filter by</p>
          </div>

          <div>
            <select className='job-type'  value={jobType} onChange={(e)=>{
              setJobType(e.target.value)
            }}>
              <option value="">All jobs type</option>
              <option value="Full-time">Full-time</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

           <div >
            <select className='job-relevant'  value={sortBy} onChange={(e)=>{
              setSortBy(e.target.value)
            }}>
              <option value="relevant">Most relevant</option>
              <option value="title">Title A-Z</option>
              <option value="company">Company A-Z</option>
            </select>
          </div>

          <button className='clear-btn' onClick={()=>{
            setJobType("");
            setSortBy("")
          }}>Clear filters</button>
        </div>
      </div>
      
      
      <div className='job-cards'>

        {filterJob.map((job)=>{
          return(
          <div className='card1' key={job.id}>
        <div className='company-letter'>
        <p className='first-letter'>{job.initial}</p>
        <Bookmark size={18} color='#6b7280'/>
        </div>

      <h3 className='role'>{job.title}</h3>
      <p className='company-name'><BriefcaseBusiness size={13} color='#6b7280'/>{job.company}</p>
      <div className='location'>
        <p className='location-mode'> <MapPin size={12} color='#6b7280'/>{job.location}-{job.mode}</p>
        <p className='job-mode'> <Clock size={12} color='#6b7280'/>{job.type}</p>
      </div>

      <div className='salary-apply'>
        <p className='salary'>{job.salary}</p>
        <button className='apply-btn' onClick={()=>{navigate("/apply",{state:{job:job}})}}><Link to="/apply" id='job-apply'>Apply</Link></button>
      </div>
    </div>
        );
        })}


  </div>

    </div>


 

</div>
  )
}

export default Jobs
