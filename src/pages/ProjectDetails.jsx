import React from 'react'
import PageInsideNavBar from '../components/PageInsideNavBar'
import IndividualProjectDetails from '../components/IndividualProjectDetails'
import { useParams } from 'react-router-dom'

const ProjectDetails = () => {
  const {project} = useParams();
  // console.log(project);
  return (
    <div className='text-black bg-fucfhsia-700 p-4  w-screen min-w-106.25 h-screen  flex flex-col justify- mobUp:flex-row'>
      <PageInsideNavBar pageName="Work" pageLink="work" isColorChange={true}/>
      <IndividualProjectDetails project={project}/>
      {/* <PageInsideNavBar pageName="Work" pageLink="work" /> */}
    </div>
  )
}

export default ProjectDetails
