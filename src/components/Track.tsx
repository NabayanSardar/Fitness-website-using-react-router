// import React from 'react';
import DumbleRolate from "../assets/DUMBLE ROLATE.png";
import TracPic from "../assets/TracImg.png";

const BMICalculator = () => {
  return (
    <section className="bg-[#11161d] py-20 px-8 md:px-16 lg:px-24 relative overflow-hidden">
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center text-white/[0.02] text-7xl md:text-9xl font-black uppercase tracking-[0.1em] pointer-events-none select-none opacity-10"
      style={{
                WebkitTextStroke: "2px white",
                fill: "transparent",
                color: "transparent",
              }}>
        FITNESS
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between relative z-10">
        
        {/* Left Side Content Container */}
        <div className="w-full lg:w-7/12">
          <div className="text-[#ccff00] text-xs font-black uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
            <img
              src={DumbleRolate}
              alt="DumbleRolate"
              className="w-4 h-4 object-cover"
            />
            Track Your Health Goals
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8">
            Know Your <span className="text-[#ccff00]">Fitness Level</span>
          </h2>

          <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            <input 
              type="text" 
              placeholder="Height / cm" 
              className="bg-[#151b24] border border-gray-800 text-white text-xs rounded-md px-4 py-3.5 focus:outline-none focus:border-gray-700 tracking-wide font-medium"
            />
            <input 
              type="text" 
              placeholder="Weight / kg" 
              className="bg-[#151b24] border border-gray-800 text-white text-xs rounded-md px-4 py-3.5 focus:outline-none focus:border-gray-700 tracking-wide font-medium"
            />
            <div className="relative">
              <select className="w-full bg-[#151b24] border border-gray-800 text-gray-400 text-xs rounded-md px-4 py-3.5 focus:outline-none focus:border-gray-700 appearance-none font-medium tracking-wide">
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-500 text-[10px]">▼</div>
            </div>
            <input 
              type="text" 
              placeholder="Age" 
              className="bg-[#151b24] border border-gray-800 text-white text-xs rounded-md px-4 py-3.5 focus:outline-none focus:border-gray-700 tracking-wide font-medium"
            />
            <div className="relative sm:col-span-2">
              <select className="w-full bg-[#151b24] border border-gray-800 text-gray-400 text-xs rounded-md px-4 py-3.5 focus:outline-none focus:border-gray-700 appearance-none font-medium tracking-wide">
                <option>Select an activity level :</option>
                <option>Sedentary (Little or no exercise)</option>
                <option>Lightly Active (1-3 days/week)</option>
                <option>Moderately Active (3-5 days/week)</option>
                <option>Very Active (6-7 days/week)</option>
              </select>
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-500 text-[10px]">▼</div>
            </div>

            <button className="bg-[#ccff00] text-black font-black text-xs uppercase tracking-widest px-8 py-4 mt-2 rounded-sm hover:bg-white transition-colors duration-300 w-fit shadow-md">
              Calculate BMI
            </button>
          </form>
        </div>

        {/* Right Asset Placeholder Graphic */}
        <div className="">
          <img
              src={TracPic}
              alt="TracPic"
              className="w-full h-full object-cover opacity-25"
            />
        </div>

      </div>
    </section>
  );
};

export default BMICalculator;