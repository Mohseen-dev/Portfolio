import React from 'react'

const ProjectDescription = ({description}) => {
  return (
    <div className='bg-gray-4000 px-40'>
      <h1 className='font-grand text-[3rem] font-normal'>{description}</h1>
    </div>
  )
}

export default ProjectDescription
