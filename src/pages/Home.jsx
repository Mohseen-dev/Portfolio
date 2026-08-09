import React from "react";
import { CiLinkedin } from "react-icons/ci";
import { FaGithubSquare } from "react-icons/fa";
import { PiCopyright } from "react-icons/pi";
import { SiLeetcode } from "react-icons/si";
import { NavLink } from "react-router-dom";
import MainSection from '../components/MainSection';
import NavBar from "../components/NavBar";

const Home = () => {
  return (
    <div className="text-black bg-fuchsia-7000 p-4 w-screen min-w-106.25 h-screen flex flex-col justify-between mobUp:flex-row">
      {/* <div
        className="
    group relative overflow-hidden
    min-w-12.5 h-10
    flex justify-between items-center
    px-2
    rounded-full
    text-black
    hover:text-white
    bg-transparent
    mobUp:flex-col
    mobUp:justify-between
    mobUp:py-6
    mobUp:h-auto
  "
      >
        <div
          className="
      absolute inset-0
      bg-black
      rounded-full
      origin-left
      scale-x-1
      mobUp:scale-x-1
      transition-transform
      duration-700
      ease-out
      group-hover:scale-x-100
    "
        />

        <div className="relative z-10 flex gap-10 items-center mobUp:flex-col">
          <div>
            <CiLinkedin size={25} />
          </div>

          <div>
            <FaGithubSquare size={25} />
          </div>

          <div>
            <SiLeetcode size={25} />
          </div>

          <div className="ml-10 w-[1.5px] h-25 transform rotate-270 bg-black group-hover:bg-white mobUp:rotate-0 mobUp:ml-0"></div>
        </div>

        <div className="relative z-10 flex-col-reverse items-center gap-3 hidden mobUp:flex">
          <PiCopyright />
          <p className="transform rotate-270 text-center text-sm">2026</p>
        </div>
      </div> */}
      <NavBar isBgWhite={true}/>
      {/* <div className="relative  bg-blue-4000  flex flex-col justify-evenly gap-4 mobUp:py-15 mobUp:px-10 mobUp:justify-start  md:flex-row md:px-0 ">
        <div className="quickBio w-[30%] min-w-95 px-3 flex flex-col justify-end bg-red-5000 md:min-w-[30%] mobUp:px-10">
          <div>
            <h1 className="font-mont font-semibold my-5">
              MOHD MOHSEEN&nbsp;KHAN
            </h1>
            <p className="font-mont my-5">
              Award-winning Product Designer working full-time at Detail
              Technologies – winner of Apple’s iPad App of the Year 2025.
            </p>
            <h1 className="font-mont my-5">React Developer and Partner</h1>
          </div>
        </div>
        <div className="mainLinkSection mobUp:w-[60%] font-grand flex flex-col justify-between items-start bg-green-4000 md:px-5 md:justify-center md:items-center ">
          <div className="h-full flex flex-col justify-between gap-2 md:gap-0 w-min items-start bg-amber-6000">
            <div className=" transform transition-all ease-out duration-300 hover:translate-x-5 hover:skew-x-[-15deg]">
              <NavLink to='/work'
                
                className="text-7xl md:text-7xl lg:text-8xl xl:text-9xl"
              >
                WORK
              </NavLink>
            </div>
            <div className=" transform transition-all ease-out duration-300 hover:translate-x-5 hover:skew-x-[-15deg]">
              <NavLink to='/work'
                className="text-7xl md:text-7xl lg:text-8xl xl:text-9xl"
              >
                ABOUT
              </NavLink>
            </div>
            <div className=" transform transition-all ease-out duration-300 hover:translate-x-5 hover:skew-x-[-15deg]">
              <NavLink to='/work'
                className="text-7xl md:text-7xl lg:text-8xl xl:text-9xl"
              >
                RESUME
              </NavLink>
            </div>
            <div className=" transform transition-all ease-out duration-300 hover:translate-x-5 hover:skew-x-[-15deg]">
              <NavLink to='/work'
                className="text-7xl md:text-7xl lg:text-8xl xl:text-9xl"
              >
                CONTACT
              </NavLink>
            </div>
          </div>
        </div>
      </div> */}
      <MainSection quickBioHeading="Mohd Mohseen&nbsp;Khan" quickBioPara="Award-winning Product Designer working full-time at Detail Technologies – winner of Apple’s iPad App of the Year 2025." quickBioParaBottamHeading="Framer Developer and Partner." mainLinkSectionHeading_1="WORK" mainLinkSectionHeading_2="ABOUT" mainLinkSectionHeading_3="RESUME" mainLinkSectionHeading_4="CONTACT" link_1="work" link_2="about" link_3="resume" link_4="contact" isShowDomain={false} isColorChange={false}/>
    </div>
  );
};

export default Home;
