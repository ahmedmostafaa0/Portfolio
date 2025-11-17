import { useEffect, useState } from "react";
import Contact from "./Components/Contact";
import Hero from "./Components/Hero";
import Loader from "./Components/Loader";
import Services from "./Components/Services";

const App = () => {
  const [isLoading, setIsloading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsloading(false);
    }, 2000);
    return () => clearTimeout(timer);
  });
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-red-500 dark:text-yellow-500 transition-colors duration-500">
      <Loader isLoading={isLoading} />
      {!isLoading && (
        <>
          <Hero />
          <Services />
          <Contact />
        </>
      )}
    </div>
  );
};

export default App;
