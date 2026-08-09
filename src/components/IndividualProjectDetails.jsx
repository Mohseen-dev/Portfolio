import React from "react";
import ProjectName from "./ProjectName";
import ProjectDescription from "./ProjectDescription";
import Role from "./Role";
import ProjectImage from "./ProjectImage";
import HeadingPara from "./HeadingPara";
import Button from "./Button";

//  first match the project from all project Data
const projectData = {
  DropPin: {
    name: "DropPin",
    description:
      "A photographic and video portfolio website I built in Webflow for director and photographer, Paul Ward.",
    image1:
      "https://framerusercontent.com/images/xjGezjuzczkNoKFIOCklBuc7THU.png",
    heading:
      "I really enjoy being able to define the content management system structure of a website, systems are just my thing.",
    para: "I love an agile process, all three of us shared references with each other often.",
    image2:
      "https://framerusercontent.com/images/10cvgIkrcCyZvgeAcHkRasEk3k.jpg",
  },

  EduSchedular: {
    name: "EduSchedular",
    description: "EduSchedular project description.",
    image1: "...",
    heading: "EduSchedular heading.",
    para: "EduSchedular details.",
    image2: "...",
  },

  MohMeet: {
    name: "MohMeet",
    description: "MohMeet project description.",
    image1: "...",
    heading: "MohMeet heading.",
    para: "MohMeet details.",
    image2: "...",
  },

  BusTracker: {
    name: "BusTracker",
    description: "BusTracker project description.",
    image1: "...",
    heading: "BusTracker heading.",
    para: "BusTracker details.",
    image2: "...",
  },
};

const IndividualProjectDetails = ({ project }) => {
  // console.log("project datas of all : ", projectData);
  const data = projectData[project];
  // console.log(data);
  // console.log(data.name)

  if (!data) {
    return <h1>Project not found</h1>;
  }

  return (
    <div className="individualProjectDetailswrapper bg-red-5000 w-[calc(100%-8.25rem)] mx-auto pb-15 overflow-y-auto">
      <ProjectName projectName={data.name} />

      <div className="flex flex-col gap-15 pt-15">
        <ProjectDescription description={data.description} />

        <Role />

        <ProjectImage imgScr={data.image1} />

        <HeadingPara heading={data.heading} para={data.para} />

        <ProjectImage imgScr={data.image2} />

        <Button />
      </div>
    </div>
  );
};

export default IndividualProjectDetails;
