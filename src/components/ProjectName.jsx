import React from 'react'

const ProjectName = ({projectName="DropPin"}) => {
  return (
    <div className=" bg-black w-full h-full text-center flex justify-center items-end">
      <div className='bg-amber-4000 text-white text-[12rem] mb-15 font-grand'>
        {projectName}
      </div>
    </div>
  )
}

export default ProjectName
