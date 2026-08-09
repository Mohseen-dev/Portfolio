import PageInsideNavBar from "../components/PageInsideNavBar";

const Contact = () => {
  return (
    <div className="text-black bg-white p-4 w-screen min-w-106.25 h-screen flex flex-col  mobUp:flex-row">
      <PageInsideNavBar pageName="Home" pageLink="" isColorChange={true} />
      <div className="flex flex-col ml-20 bg-red-3000 justify-center-safe  text-black">
        <h1 className="text-[12rem] bg-blue-2000 w-fit h-fit font-grand leading-none">
          Hello.
        </h1>
        <p className="font-mont my-6 leading-7 ">
          Need a beautiful, well-structured website <br /> that you can own and
          maintain yourself? Get in touch.
        </p>
        <div className="flex flex-col font-mont">
          <div className="flex">
            <h1>Email:&nbsp;</h1>
            <h1 className="underline underline-offset-2">
              mohseenkhan908409@gmail.com
            </h1>
          </div>
          <div className="flex">
            <h1>On the Internet:&nbsp;</h1>
            <div className="flex gap-1">
              <h1 className="underline underline-offset-2 cursor-pointer">
                LinkedIn
              </h1>
              <h1 className="">/</h1>
              <h1 className="underline underline-offset-2 cursor-pointer">
                Github
              </h1>
              <h1 className="">/</h1>
              <h1 className="underline underline-offset-2 cursor-pointer">
                Naukri
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Contact;
