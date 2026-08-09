import React from "react";
import PageInsideNavBar from "../components/PageInsideNavBar";
import Mohseen from "../assets/Mohseen.png"

const About = () => {
  return (
    <div className="text-black bg-white p-4 w-screen min-w-106.25 h-screen flex flex-col  mobUp:flex-row">
      <PageInsideNavBar pageName="Home" pageLink=""isColorChange={true} />
      <div className="flex  ml-20 w-[calc(100%-11.20rem)] bg-blue-6000 mx-auto bg-red-3000 justify-center-safe  bg-red-3000">
        <div className="bg-blue-5000 aboutrightSection flex flex-col gap-10 w-[60%] mt-20 mb-10 pr-5 overflow-y-auto">
          <h3 className="font-grand text-[13rem] leading-none">About</h3>
          <h3 className="font-grand text-[2.5rem]">
            I'm Mohseen. A developer, problem solver and builder.
          </h3>
          <p className="font-mont text-[14px]">
            I’m a Computer Science student and Full-Stack Developer who enjoys
            turning ideas into real, working products. I’ve always been curious
            about how things work behind the screen—from writing my first lines
            of code to building complete web applications with modern
            technologies.
          </p>
          <p className="font-mont text-[14px]">
            My journey started with the fundamentals of <span className="font-mont text-sm font-semibold">HTML, CSS and
            JavaScript</span>, and gradually grew into <span className="font-mont text-sm font-semibold">React.js, Node.js, Express.js
            and MongoDB</span>. Along the way, I became more interested in what happens
            beyond the UI: designing APIs, structuring databases, handling
            authentication, thinking about scalability and building systems that
            solve actual problems.
          </p>
          <p className="font-mont text-[14px]">
            What excites me most about development is not simply writing code.
            It’s understanding a problem, breaking it into smaller pieces,
            designing the right solution and then turning that solution into
            something people can actually use.
          </p>
          <p className="font-mont text-[14px]">
            I believe a good developer shouldn't build things just because they
            can be built. The goal is to solve the right problem in the simplest
            and most effective way possible.
          </p>
          <p className="font-mont text-[14px]">
            One of the principles I try to follow is:
          </p>
          <h3 className="font-grand text-[2.5rem]">
            “First understand the problem. Then build the solution.”
          </h3>
          <p className="font-mont text-[14px]">
            My current focus is becoming a Full-Stack Developer with a strong
            foundation in AI, while continuously improving my understanding of
            system design, backend architecture and real-world product
            development.
          </p>
          
          <div className="flex flex-col gap-4">
            <h3 className="font-grand text-[2rem]">EXPERIENCE</h3>

            <div className="flex ">
              <h1 className="font-mont  text-sm font-semibold">Frontend:&nbsp;</h1>
              <h1 className="font-mont text-sm">
                HTML / CSS / JavaScript / React.js
              </h1>
            </div>
            <div className="flex ">
                <h1 className="font-mont  text-sm font-semibold">Backend:&nbsp;</h1>
                <h1 className="font-mont text-sm">Node.js / Express.js / REST APIs</h1>
              
            </div>
            <div className="flex ">
              <h1 className="font-mont font-semibold">Database:&nbsp;</h1>
              <h1 className="font-mont text-sm">MongoDB</h1>
            </div>
            <div className="flex ">
              <h1 className="font-mont  text-sm font-semibold">
                Tools & Technologies:&nbsp;
              </h1>
              <h1 className="font-mont text-sm">
                Git / GitHub / JWT / bcrypt / Cloudinary
              </h1>
            </div>
            <div className="flex ">
              <h1 className="font-mont  text-sm font-semibold">
                Currently Exploring:&nbsp;
              </h1>
              <h1 className="font-mont text-sm">
                AI / Machine Learning / System Design / Scalable Backend
                Architecture
              </h1>
            </div>
          </div>
          <h3 className="font-grand text-[2rem]">WHAT I BUILD</h3>
          <p className="font-mont text-[14px]">
            I enjoy building projects that go beyond simple demos—projects that
            have real users, real workflows and real problems to solve.
          </p>
          <p className="font-mont text-[14px]">
            From designing the database and API architecture to building the
            frontend and connecting everything together, I like understanding
            the complete journey of a product.
          </p>
          <p className="font-mont text-[14px]">My goal is simple:</p>
          <h3 className="font-grand text-[2.6rem]">
            “Keep learning. Keep building. Keep solving better problems.”
          </h3>
        </div>
        <div className="bg-olive-5000 w-1/2 py-20 px-10">
        <img className="object-contain w-full h-full" src={Mohseen} alt="" /></div>
      </div>
    </div>
  );
};

export default About;
// "https://static.iwmbuzz.com/wp-content/uploads/2021/02/stylish-looks-of-salman-khan-from-90s-see-pictures-633x920.jpg" 