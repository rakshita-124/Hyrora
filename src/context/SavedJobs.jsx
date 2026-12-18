import React, { createContext, useContext, useState } from 'react'
import { useSavedJobs } from '../context/SavedJobsContext'

const SavedJobsContext=createContext();

export const SavedJobsProvider=({children})=>{
    const[savedJobs,setSavedJobs]=useState([]);

    const toggleSaveJobs=(job)=>{
        const alreadySaved=savedJobs.some(item=>item.id == job.id)

        if(alreadySaved){
        setSavedJobs(
            savedJobs.filter(item=>item.id != job.id)
        )
    }else {
    setSavedJobs([...savedJobs, job])
  }

    }

}
const SavedJobs = () => {
    const { savedJobs, toggleSaveJobs } = useSavedJobs()
  return (
    <div>
      <SavedJobsContext.Provider value={{savedJobs,toggleSaveJobs}}>
        {children}
      </SavedJobsContext.Provider>
    </div>
  )
}

export default useSavedJobs=()=>useContext(SavedJobsContext)
