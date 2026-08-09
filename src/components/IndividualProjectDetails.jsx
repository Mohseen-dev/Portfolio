import React from "react";
import ProjectName from "./ProjectName";
import ProjectDescription from "./ProjectDescription";
import Role from "./Role";
import ProjectImage from "./ProjectImage";
import HeadingPara from "./HeadingPara";
import Button from "./Button";

const IndividualProjectDetails = () => {
  return (
    <div className="individualProjectDetailswrapper bg-red-5000 w-[calc(100%-8.25rem)] mx-auto pb-15 overflow-y-auto">
      <ProjectName />
      <div className="flex flex-col gap-15 pt-15">
        <ProjectDescription description="A photographic and video portfolio website I built in Webflow for director and photographer, Paul Ward." />
        <Role />
        <ProjectImage imgScr="https://framerusercontent.com/images/xjGezjuzczkNoKFIOCklBuc7THU.png?scale-down-to=2048&width=3306&height=1756" />
        <HeadingPara
          heading="I really enjoy being able to define the content management system structure of a website, systems are just my thing. "
          para="I love an agile process, all three of us shared references with each other often, sent through quick designed ideas we had, Daniel bringing it all together in the end. I also started developing the site while the design was still in flux and the process was really fluid. "
        />
        <ProjectImage imgScr="https://framerusercontent.com/images/10cvgIkrcCyZvgeAcHkRasEk3k.jpg?scale-down-to=2048&width=2304&height=1537" />
        <Button />
      </div>
    </div>
  );
};

export default IndividualProjectDetails;
