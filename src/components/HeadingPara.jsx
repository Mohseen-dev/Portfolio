import React from 'react'

const HeadingPara = ({heading , para}) => {
  return (
    <div className='bg-gray-4000 px-40'>
      <h1 className='font-grand text-[3rem]'>{heading}</h1>
      <p className='font-mont'>{para}</p>
    </div>
  )
}

export default HeadingPara
