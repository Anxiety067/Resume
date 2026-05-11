import React from "react";
import CircularText from "../assets/CircularText.svg";

const HireMe = () => {
  return (
    <div className="fixed right-4 bottom-4 flex items-center justify-center overflow-hidden">
      <div className="w-48 h-auto flex items-center justify-center relative">
        <img
          src={CircularText}
          alt="Circular Text"
          className="fill-dark animate-spin-slow"
        />
        <a
          href="mailto:beenishshrestha2@gmail.com"
          className="flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-dark text-light font-bold shadow-md border border-solid border-dark w-20 h-20 rounded-full"
        >
          Hire Me
        </a>
      </div>
    </div>
  );
};

export default HireMe;
