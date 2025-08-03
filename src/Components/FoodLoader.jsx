import React from "react";

const FoodLoader = ({ width , text }) => {
  return (
    <div
      className={`flex flex-col justify-center items-center h-full bg-gray-500 ${width}`}
    >
      <div className="relative w-60 h-60 flex items-end justify-center">
        {/* Pan base (side view) */}
        <div className="absolute bottom-0 w-40 h-8 bg-gray-800 rounded-b-lg shadow-md z-10" />

        {/* Pan handle */}
        <div className="absolute bottom-2 right-[-30px] w-16 h-3 bg-gray-700 rounded-full rotate-[15deg] shadow-sm z-0" />

        {/* Bouncing yolk or patty */}
        <div className="absolute bottom-8 animate-bounce z-20">
          <div className="w-32 h-6 bg-yellow-400 rounded-full border-[2px] border-yellow-300" />
        </div>
        {/* Steam rising – centered above yolk */}
        <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex gap-1 z-30">
          <div className="w-2 h-10 bg-white opacity-30 rounded-full animate-steam" />
          <div className="w-2 h-10 bg-white opacity-40 rounded-full animate-steam delay-200" />
          <div className="w-2 h-10 bg-white opacity-30 rounded-full animate-steam delay-400" />
        </div>
      </div>
       <h2 className="font-bold text-4xl xs:text-2xl text-center text-white">{text}</h2>
    </div>
  );
};

export default FoodLoader;
