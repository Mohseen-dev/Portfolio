import React from "react";
import { CiLinkedin } from "react-icons/ci";
import { FaGithubSquare } from "react-icons/fa";
import { PiCopyright } from "react-icons/pi";
import { SiLeetcode } from "react-icons/si";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <div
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
          <NavLink to="https://www.linkedin.com/in/mohd-mohseen/">
            <CiLinkedin size={25} />
          </NavLink>
        </div>

        <div>
          <NavLink to="https://github.com/Mohseen-dev">
            <FaGithubSquare size={25} />
          </NavLink>
        </div>

        <div>
          <NavLink to="https://leetcode.com/u/Mohd_Mohseen_Khan/">
            <SiLeetcode size={25} />
          </NavLink>
        </div>

        <div className="ml-10 w-[1.5px] h-25 transform rotate-270 bg-black group-hover:bg-white mobUp:rotate-0 mobUp:ml-0"></div>
      </div>

      <div className="relative z-10 text-xs font-medium flex-col-reverse items-center gap-3 hidden mobUp:flex">
        <PiCopyright />
        <p className="transform rotate-270 text-center text-xs font-medium">2026</p>
      </div>
    </div>
  );
};

export default NavBar;
