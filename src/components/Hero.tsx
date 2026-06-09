// import React from 'react';
import homeImg from "../assets/studio-portrait-bearded-brutal-male-isolated-gray-background 1.png";

const Hero = () => {
  return (
    <>
    <section className="bg-[#11161d] min-h-[85vh] px-8 md:px-16 lg:px-24 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
      {/* Left Content */}
      <div className="w-full md:w-1/2 z-10 py-12">
        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight uppercase tracking-tight">
          Your Body Can <span className="text-[#ccff00]">Stand</span> <br /> Almost Anything.
        </h1>
        
        <div className="flex gap-4 my-6">
          <div className="w-1.5 bg-[#ccff00] shrink-0"></div>
          <p className="text-gray-400 text-sm max-w-md leading-relaxed">
            It's your mind that needs convincing. Push past your limits, stay committed, and watch as your body transforms into a powerhouse of strength and resilience. Start your journey today & truly capable of!
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 my-10 max-w-lg">
          <div>
            <div className="text-2xl md:text-3xl font-black text-white">1,200+</div>
            <div className="text-xs text-gray-400 mt-1">Active Members</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-black text-white">12+</div>
            <div className="text-xs text-gray-400 mt-1">Certified Trainers</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-black text-white">20+</div>
            <div className="text-xs text-gray-400 mt-1">Year Of Experience</div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <button className="bg-[#ccff00] text-black font-bold text-sm px-8 py-3 rounded-sm shadow-lg hover:bg-white transition duration-300">
            Get Started
          </button>
          <button className="border border-gray-600 text-white font-bold text-sm px-8 py-3 rounded-sm hover:bg-gray-800 transition duration-300">
            Explore More
          </button>
        </div>
      </div>

      {/* Right Content / Placeholder for Image */}
      <div className="w-full md:w-1/2 h-[500px] md:h-[650px] relative flex justify-center items-end">
        {/* Placeholder Box for your Model Graphic */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#11161d] via-transparent to-transparent z-10" />
        <div className="w-full h-full bg-gray-800 rounded-lg flex items-center justify-center text-gray-500">
          <img 
            src={homeImg} 
            alt="homeImg" 
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Rotating Graphic Accent */}
        <div className="absolute top-10 right-10 w-28 h-28 rounded-full border-2 border-dashed border-gray-700 flex items-center justify-center animate-spin-slow">
          <div className="w-20 h-20 rounded-full bg-[#ccff00] text-black flex items-center justify-center font-black text-center text-[9px] uppercase tracking-tighter p-1">
            Gym Workout
          </div>
        </div>
      </div>
    </section>

    {/* Sliding Marquee Ribbon Text Banner */}
      <div className="w-full bg-[#ccff00] py-4 md:py-5 overflow-hidden select-none border-y border-black/10 flex items-center relative">
        <div className="flex whitespace-nowrap gap-12 items-center animate-marquee font-sans">
          {/* Track 1 */}
          <div className="text-xl md:text-2xl font-black text-black uppercase tracking-tight flex items-center gap-12">
            <div>Live Classes</div> <div>✦</div>
            <div>Personal Trainers</div> <div>✦</div>
            <div>Outdoor & Online Trainers</div> <div>✦</div>
            <div>Personal Training</div> <div>✦</div>
          </div>
          {/* Track 2 (Required for seamless loop padding) */}
          <div className="text-xl md:text-2xl font-black text-black uppercase tracking-tight flex items-center gap-12" aria-hidden="true">
            <div>Live Classes</div> <div>✦</div>
            <div>Personal Trainers</div> <div>✦</div>
            <div>Outdoor & Online Trainers</div> <div>✦</div>
            <div>Personal Training</div> <div>✦</div>
          </div>
          {/* Track 3 */}
          <div className="text-xl md:text-2xl font-black text-black uppercase tracking-tight flex items-center gap-12" aria-hidden="true">
            <div>Live Classes</div> <div>✦</div>
            <div>Personal Trainers</div> <div>✦</div>
            <div>Outdoor & Online Trainers</div> <div>✦</div>
            <div>Personal Training</div> <div>✦</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;