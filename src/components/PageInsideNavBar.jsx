import React from 'react'
import { CiLinkedin } from 'react-icons/ci'
import { FaGithubSquare } from 'react-icons/fa'
import { PiCopyright } from 'react-icons/pi'
import { SiLeetcode } from 'react-icons/si'
import { NavLink } from 'react-router-dom'

const PageInsideNavBar = ({pageName,pageLink,isColorChange}) => {
  return (
    <div
        className={`
    group relative 
    min-w-12.5 h-10
    flex justify-between items-center
    px-2
    my-2
    rounded-full
    ${isColorChange?"text-black hover:bg-white":"text-white hover:bg-black"}
    // hover:text-black
    bg-transparent
    mobUp:flex-col
    mobUp:justify-between
    mobUp:py-6
    mobUp:h-auto
  `}
      >
        <div
          className={`
      absolute inset-0
      ${isColorChange?" bg-black":" bg-white"}
      rounded-full
      origin-left
      scale-x-1
      mobUp:scale-x-1
      transition-transform
      duration-700
      ease-out
      group-hover:scale-x-100
    `}
        />

        <div className="relative z-10 flex gap-10 py-3 items-center mobUp:flex-col">
          
          <div>
            <h2 className={`${isColorChange?"text-black group-hover:text-white":"text-white group-hover:text-black"} transform rotate-0 mobUp:rotate-270 font-mont text-[12px] font-semibold hover:underline  decoration-[1.5px] underline-offset-5 `}><NavLink to={`/${pageLink}`}>{pageName}</NavLink></h2>
          </div>

          <div className={`ml-10 w-[1.5px] h-25 transform rotate-270 ${isColorChange?"bg-black group-hover:bg-white":"bg-white group-hover:bg-black"} mobUp:rotate-0 mobUp:ml-0 `}></div>
        </div>

        <div className={`relative ${isColorChange?"text-black group-hover:text-white":"text-white group-hover:text-black"} z-10 flex-col-reverse items-center gap-3 hidden mobUp:flex`}>
          <PiCopyright />
          <p className="transform rotate-270 text-center text-sm">2026</p>
        </div>
      </div> 
  )
}

export default PageInsideNavBar
