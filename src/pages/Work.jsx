import React from "react";
import NavBar from "../components/NavBar";
import PageInsideNavBar from "../components/PageInsideNavBar";
import MainSection from "../components/MainSection";
import MainSectionWork from "../components/MainSectionWork";

const Work = () => {
  return (
    <div className="text-black bg-black p-4 w-screen min-w-106.25 h-screen flex flex-col justify-between mobUp:flex-row">
      <PageInsideNavBar pageName="Home" pageLink="" />
      <MainSectionWork
        quickBioHeading="Work"
        quickBioPara="This is a showcase of my best work in a variety of fields including Graphic and Web Design, No-Code Development, Product Design and Product Management."
        quickBioParaBottamHeading="The world of digital design and development is constantly evolving and so has my role throughout my career."
        mainLinkSectionHeading_1="DropPin"
        mainLinkSectionHeading_2="EduSchedular"
        mainLinkSectionHeading_3="MohMeet"
        mainLinkSectionHeading_4="BusTracker"
        link_1="DropPin"
        link_2="EduSchedular"
        link_3="MohMeet"
        link_4="BusTracker"
        isShowDomain={true}
        isColorChange={true}
      />
    </div>
  );
};

export default Work;
