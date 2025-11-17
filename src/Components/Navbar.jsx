import { useEffect, useRef, useState } from "react";
import { useTheme } from "../context/themeContext";

const Navbar = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  const isScrollingRef = useRef(false);

  const handleNavLink = (e, sectionId) => {
    e.preventDefault();
    setActiveSection(sectionId);
    isScrollingRef.current = true;
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      isScrollingRef.current = false;
    }, 1000);
  };

useEffect(() => {
  const handleScroll = () => {
    if(isScrollingRef.current) return
    const sections = ['home', 'contact', 'services']
    sections.forEach(sectionId => {
      const element = document.getElementById(sectionId)
      if(element){
        const {top, bottom} = element.getBoundingClientRect()
        if(top <= 100 && bottom >= 100){
          setActiveSection(sectionId)
        }
      }
    })
  }
  window.addEventListener('scroll', handleScroll)
  return () => window.removeEventListener('scroll', handleScroll)
}, [])

  return (
    <div className="w-full md:h-12 sm:h-14 py-4 flex flex-col md:flex-row justify-center items-center md:justify-between xl:px-36 lg:px-24 md:px-12 sm:px-6 px-4 fixed top-0 z-50 bg-white dark:bg-gray-900 transition-colors duration-500">
      <div className="flex items-center sm:gap-x-4 gap-x-2">
        <a href="#" className="md:text-2xl sm:text-xl text-lg ">
          Ahmed Mostafa
        </a>
        <i
          onClick={toggleDarkMode}
          className={`bx ${
            darkMode ? "bx-sun" : "bx-moon"
          } md:text-3xl sm:text-2xl text-xl text-gray-600 dark:text-gray-200 sm:ml-4 ml-2 cursor-pointer`}
        ></i>
      </div>
      <div>
        <a
          href="#home"
          className={`group lg:text-lg md:text-base text-sm font-light
          lg:mr-12 mr-8 tracking-wide relative ${
            activeSection === "home"
              ? "text-red-500 dark:text-yellow-500"
              : "text-gray-600 dark:text-white"
          }`}
          onClick={(e) => handleNavLink(e, "home")}
        >
          Home
          <span
            className={`absolute -bottom-1 left-0 w-full h-px transform scale-x-0 
          group-hover:scale-x-100 group-hover:origin-left origin-right transition-transform duration-300 ${
            activeSection === "home"
              ? "bg-red-500 dark:bg-yellow-500 scale-x-100"
              : "bg-gray-600 dark:bg-white scale-x-0"
          }`}
          ></span>
        </a>
        <a
          href="#services"
          className={`group lg:text-lg md:text-base text-sm font-light text-gray-600 dark:text-white
        lg:mr-12 mr-8 tracking-wide relative ${
          activeSection === "services"
            ? "text-red-500 dark:text-yellow-500"
            : "text-gray-600 dark:text-white"
        }`}
          onClick={(e) => handleNavLink(e, "services")}
        >
          Services
          <span
            className={`absolute -bottom-1 left-0 w-full h-px bg-gray-600 dark:bg-white transform scale-x-0 
          group-hover:scale-x-100 group-hover:origin-left origin-right transition-transform duration-300 ${
            activeSection === "services"
              ? "bg-red-500 dark:bg-yellow-500 scale-x-100"
              : "bg-gray-600 dark:bg-white scale-x-0"
          }`}
          ></span>
        </a>
        <a
          href="#contact"
          className={`group lg:text-lg md:text-base text-sm font-light text-gray-600 dark:text-white
        lg:mr-12 mr-8 tracking-wide relative ${
          activeSection === "contact"
            ? "text-red-500 dark:text-yellow-500"
            : "text-gray-600 dark:text-white"
        }`}
          onClick={(e) => handleNavLink(e, "contact")}
        >
          Contact
          <span
            className={`absolute -bottom-1 left-0 w-full h-px bg-gray-600 dark:bg-white transform scale-x-0 
          group-hover:scale-x-100 group-hover:origin-left origin-right transition-transform duration-300 ${
            activeSection === "contact"
              ? "bg-red-500 dark:bg-yellow-500 scale-x-100"
              : "bg-gray-600 dark:bg-white scale-x-0"
          }`}
          ></span>
        </a>
      </div>
    </div>
  );
};

export default Navbar;
