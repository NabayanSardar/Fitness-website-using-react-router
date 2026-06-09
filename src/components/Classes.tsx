// import React from 'react';
import DumbleRolate from "../assets/DUMBLE ROLATE.png";

const Classes = () => {
  const categories = [
    "Strength Training",
    "Personal Training",
    "Nutrition Training",
    "Group Workout"
  ];

  return (
    <section className="bg-[#11161d] py-24 px-6 relative">
      {/* Background Section Title Stamp */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center text-white/[0.02] text-7xl md:text-9xl font-black uppercase tracking-[0.15em] pointer-events-none select-none opacity-10
      "style={{
                WebkitTextStroke: "2px white",
                fill: "transparent",
                color: "transparent",
              }}>
        CLASSES
      </div>

      <div className="text-center max-w-2xl mx-auto mb-14 relative z-10">
        <div className="text-[#ccff00] text-xs font-black uppercase tracking-[0.2em] mb-3 flex items-center justify-center gap-2">
          <img
              src={DumbleRolate}
              alt="DumbleRolate"
              className="w-4 h-4 object-cover"
            />
          Fitness Class
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight leading-tight">
          Transform Your Body With Our <br />
          <span className="text-[#ccff00]">Dynamic Fitness</span> Classes
        </h2>
      </div>

      {/* Styled List Group Containers */}
      <div className="w-full max-w-4xl mx-auto flex flex-col gap-4 relative z-10">
        {categories.map((title, index) => (
          <div 
            key={index} 
            className="bg-[#151b24] border border-gray-800/60 rounded-xl px-6 py-4.5 flex items-center justify-between group cursor-pointer hover:border-gray-700 hover:bg-[#19212c] transition-all duration-300"
          >
            <span className="text-white font-black text-base md:text-lg tracking-wide group-hover:text-[#ccff00] transition duration-200">
              {title}
            </span>
            <div className="w-11 h-11 bg-[#ccff00] rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
              <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
              </svg>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <button className="bg-[#ccff00] text-black font-black text-xs uppercase tracking-widest px-8 py-3.5 hover:bg-white transition duration-300">
          Explore More
        </button>
      </div>
    </section>
  );
};

export default Classes;