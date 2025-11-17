import Navbar from "./Navbar";
import {
  aboutText,
  letters,
  professionTexts,
  socialIcons,
} from "./../data/index";
import { useEffect, useState } from "react";
import NavigationCircles from "./NavigationCircles";

const Hero = () => {
  const [hoveredLetter, setHoveredLetter] = useState(null);
  const [currentText, setCurrentText] = useState(professionTexts[0]);
  const [isRotating, setIsRotating] = useState(false);
  const [isTextVisible, setIsTextVisible] = useState(false);
  const [roadImageOpacity, setRoadImageOpacity] = useState(0.5);

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      setIsRotating(true);
      setTimeout(() => {
        currentIndex = (currentIndex + 1) % professionTexts.length;
        setCurrentText(professionTexts[currentIndex]);
        setIsRotating(false);
      }, 300);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div id='home' className="w-full h-screen flex flex-col justify-center items-center isolate relative z-10">
      <Navbar />
      <div
        className="flex flex-col md:items-center items-start xl:gap-y-10 gap-y-3 
      xl:mb-0 md:mb-20 mb-0"
      >
        <h1
          className="flex flex-col xl:space-y-8 md:space-y-4 space-y-2 xl:text-6xl md:text-4xl 
          text-3xl md:font-normal font-bold mt-8 md:mt-0"
        >
          <span className="flex mx-auto md:mx-0">
            {letters.map((ltr, index) => (
              <span
                key={index}
                onMouseEnter={() => setHoveredLetter(index)}
                onMouseLeave={() => setHoveredLetter(null)}
                className="inline-block md:w-38 w-32 xl:-mr-20 -mr-24 relative"
              >
                {ltr.char}
                <img
                  src={ltr.img}
                  alt={`Hover image ${index + 1}`}
                  className={`xl:h-30 h1-20 absolute bottom-full -translate-x-1/2 ${
                    ltr.rotate
                  } ${hoveredLetter === index ? "visible" : "invisible"}`}
                />
              </span>
            ))}
          </span>
          <span className="text-center xl:6xl md:text-4xl text-2xl tracking-wider overflow-hidden xl:py-4 py-2">
            I'm{" "}
            <span
              className={`inline-block md:w-60 w-40 ml-2 font-extrabold origin-left 
              transform transition-transform duration-300 ${
                isRotating ? "hidden md:rotate-100" : "rotate-0"
              }`}
            >
              {currentText}
            </span>{" "}
            Web Developer
          </span>
        </h1>
        <button
          onMouseEnter={() => setRoadImageOpacity(0.8)}
          onMouseLeave={() => setRoadImageOpacity(0.5)}
          onClick={() => setIsTextVisible((prev) => !prev)}
          className="xl:w-[400px] md:w-[300px] w-[270px] bg-gray-900 dark:bg-gray-200
          md:py-1 py-0 md:px-4 px-2 xl:text-2xl md:text-xl text-base text-white dark:text-gray-900 
          tracking-widest rounded-r-4xl flex justify-between items-center md:mr-auto md:mx-0 
          mx-auto transition-colors duration-500"
        >
          {isTextVisible ? "Hide My Story" : "Read My Story"}{" "}
          <i
            className={`bx ${isTextVisible ? "bx-book-alt" : "bx-book-open"}`}
          ></i>
        </button>
        <div className="flex md:gap-12 gap-2 mr-auto absolute md:relative left-4 top-20 md:top-auto md:left-auto flex-col md:flex-row">
          {socialIcons.map((social, index) => (
            <a
              href="#"
              key={index}
              className="xl:text-3xl md:text-2xl text-red-500 dark:text-yellow-500 dark:hover:text-white hover:text-gray-900 transition-colors duration-500"
            >
              <i className={social.icon}></i>
            </a>
          ))}
        </div>
        <div className="lg:w-[600px] md:w-[500px] w-[350px] absolute -z-10">
          <img
            src="images/road.png"
            alt="Road Image"
            className="mx-auto w-1/2 transition-opacity duration-300"
            style={{
              opacity: roadImageOpacity,
            }}
          />
          <span className="xl:text-xs md:text-[10px] text-[8px] font-bold tracking-wide absolute -top-5 left-1/2 -translate-x-1/2 rotate-[3.5deg] animate-bounce">
            Looking for new challenges
          </span>
          <div
            className={`xl:h-[150px] h-[100px] px-3 xl:text-xl md:text-base text-xs font-light
            text-gray-900 dark:text-gray-200 text-justify tracking-wide overflow-y-auto transform custom-scrollbar mt-8 md:mt-4
            ${
              isTextVisible ? "scale-y-100" : "scale-0"
            } transition-transform duration-300 origin-top`}
          >
            <p className="xl:py-3 py-1 px-1 first-letter:text-[30px] first-letter:ml-5 dark:first-letter:text-yellow-500 first-letter:text-red-500">
              {aboutText}
            </p>
          </div>
        </div>
      </div>
      <NavigationCircles section="home" />
    </div>
  );
};

export default Hero;
