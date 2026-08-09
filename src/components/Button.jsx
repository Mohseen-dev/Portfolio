import React from 'react'
import { GoArrowRight } from 'react-icons/go'

const Button = () => {
  return (
   <div className='flex justify-center'>
     <button type='button' className='font-grand flex gap-4 hover:scale-110 ease-in duration-200 items-center rounded-full px-6 py-3 text-3xl bg-black text-white'>
      Check it out <GoArrowRight /> 
    </button>
   </div>
  )
}

export default Button
