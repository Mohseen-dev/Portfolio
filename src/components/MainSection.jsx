import React from "react";
import { NavLink } from "react-router-dom";

const MainSection = ({
  quickBioHeading,
  quickBioPara,
  quickBioParaBottamHeading,
  mainLinkSectionHeading_1,
  mainLinkSectionHeading_2,
  mainLinkSectionHeading_3,
  mainLinkSectionHeading_4,
  link_1,
  link_2,
  link_3,
  link_4,
  isShowDomain = false,
  isColorChange=false
}) => {
  return (
    <div className="relative  bg-blue-4000  flex flex-col justify-evenly gap-4 py-20 mobUp:py-15 mobUp:px-10 mobUp:justify-start  md:flex-row md:px-0 ">
      <div className="quickBio w-[30%] min-w-95 px-3 flex flex-col justify-end bg-red-5000 md:min-w-[30%] mobUp:px-10">
        <div className={isColorChange?"text-white":"text-black"}>
          <h1 className="quickBioHeading font-mont font-semibold my-5">
            {quickBioHeading}
          </h1>
          <p className="quickBioPara font-mont my-5">{quickBioPara}</p>
          <p className="quickBioParaBottamHeading font-mont my-5">
            {quickBioParaBottamHeading}
          </p>
        </div>
      </div>
      <div className="mainLinkSectionLinkWrapper overflow-y-auto mobUp:w-[60%] font-grand flex flex-col justify-between items-start bg-green-4000 md:px-5 md:justify-center md:items-center ">
        <div className="h-full flex flex-col justify-between gap-2 md:gap-0 w-min items-start bg-amber-6000">
          <div className={isColorChange?"text-white":"text-black"}>
            <div className=" transform transition-all ease-out duration-300 hover:translate-x-5 hover:skew-x-[-15deg]">
              <NavLink
                to={`/${link_1}`}
                className="text-7xl md:text-7xl lg:text-8xl xl:text-9xl"
              >
                {mainLinkSectionHeading_1}
              </NavLink>
            </div>
            {isShowDomain ? (
              <h1 className="font-mont mb-2">-&nbsp;Frontend Development</h1>
            ) : (
              ""
            )}
          </div>
          <div className={isColorChange?"text-white":"text-black"}>
            <div className=" transform transition-all ease-out duration-300 hover:translate-x-5 hover:skew-x-[-15deg]">
              <NavLink
                to={`/${link_2}`}
                className="text-7xl md:text-7xl lg:text-8xl xl:text-9xl"
              >
                {mainLinkSectionHeading_2}
              </NavLink>
            </div>
            {isShowDomain ? (
              <h1 className="font-mont mb-2">-&nbsp;Full Stack Development</h1>
            ) : (
              ""
            )}
          </div>
          <div className={isColorChange?"text-white":"text-black"}>
            <div className=" transform transition-all ease-out duration-300 hover:translate-x-5 hover:skew-x-[-15deg]">
              <NavLink
                to={`/${link_3}`}
                className="text-7xl md:text-7xl lg:text-8xl xl:text-9xl"
              >
                {mainLinkSectionHeading_3}
              </NavLink>
            </div>
            {isShowDomain ? (
              <h1 className="font-mont mb-2">-&nbsp;Full Stack Development</h1>
            ) : (
              ""
            )}
          </div>
          <div className={isColorChange?"text-white":"text-black"}>
            <div className=" transform transition-all ease-out duration-300 hover:translate-x-5 hover:skew-x-[-15deg]">
              <NavLink
                to={`/${link_4}`}
                className="text-7xl md:text-7xl lg:text-8xl xl:text-9xl"
              >
                {mainLinkSectionHeading_4}
              </NavLink>
            </div>
            {isShowDomain ? (
              <h1 className="font-mont mb-2">-&nbsp;Full Stack Development</h1>
            ) : (
              ""
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default MainSection;
