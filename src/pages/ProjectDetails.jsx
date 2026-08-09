import React from 'react'
import PageInsideNavBar from '../components/PageInsideNavBar'
import IndividualProjectDetails from '../components/IndividualProjectDetails'

const ProjectDetails = () => {
  return (
    <div className='text-black bg-fucfhsia-700 p-4  w-screen min-w-106.25 h-screen  flex flex-col justify- mobUp:flex-row'>
      <PageInsideNavBar pageName="Work" pageLink="work" isColorChange={true}/>
      <IndividualProjectDetails/>
      {/* <PageInsideNavBar pageName="Work" pageLink="work" /> */}
    </div>
  )
}

export default ProjectDetails
