import "boxicons/css/boxicons.min.css";
import Spline from "@splinetool/react-spline";
import { useState, useEffect } from "react";
import "boxicons/css/boxicons.min.css";

const Hero = () => {
  const [typedText, setTypedText] = useState("");
  const fullText =
    "Welcome to my portfolio! I’m Rionaldho Limnardy, a software engineer passionate about data and building modern web applications. I'm currently studying at Bina Nusantara University, where I’m honing my skills in software development, artificial intelligence, cloud computing, and databases. My goal is to create innovative solutions that make a difference.";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.substring(0, index + 1));
      index++;
      if (index === fullText.length) {
        clearInterval(interval); // stop after finishing
      }
    }, 30); // speed of typing (ms per character)

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="flex flex-col lg:flex-row items-center justify-between min-h-[calc(90vh-6rem)]">
      <div className="max-w-xl ml-[5%] z-10 mt-10 md:mt-20 lg:mt-0">
        {/* Button */}
        <div className="relative w-[95%] sm:w-48 h-10 bg-gradient-to-r from-[#656565] to-[#e99b63] shadow-[0_0_900px_20px_#e99b63] rounded-full mb-4">
          <div className="absolute inset-[3px] bg-black rounded-full flex items-center justify-center">
            <i className="bx bx-diamond mr-2"></i>
            Introducing
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold">
          Introduction
        </h1>

        {/* Paragraph with typewriter effect */}
        <p className="text-gray-200 text-base md:text-lg mt-4">
          {typedText}
          <span className="animate-blink ml-1">|</span>
        </p>
      </div>
      <div className="">
      <p className="text-center font-sans">This is my little robot, your assistant for today </p>
        <Spline scene="https://prod.spline.design/NUBW61Usl3YSwpMY/scene.splinecode" />
      </div>





    </main>
  );
};

export default Hero;
