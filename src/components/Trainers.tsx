// import React from 'react';

import DumbleRolate from "../assets/DUMBLE ROLATE.png";
import trainer1 from '../assets/trainer1.png';
import trainer2 from '../assets/trainer2.png';
import trainer3 from '../assets/trainer3.png';

const Trainers = () => {
  const trainersData = [
    {
      id: 1,
      name: "Bishal Rai",
      role: "Fitness Trainer",
      image: trainer1, 
    },
    {
      id: 2,
      name: "Mina Thapa",
      role: "Cardio Trainer",
      image: trainer3, 
    },
    {
      id: 3,
      name: "Suman Shrestha",
      role: "Yoga Trainer",
      image: trainer2, 
    }
  ];

  return (
    <section className="bg-[#11161d] py-24 px-6 relative overflow-hidden">
      {/* Huge Background Watermark Header Text */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center text-white/[0.02] text-7xl md:text-9xl font-black uppercase tracking-[0.15em] pointer-events-none select-none opacity-10"
      style={{
                WebkitTextStroke: "2px white",
                fill: "transparent",
                color: "transparent",
              }}>
        TRAINERS
      </div>

      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
        <div className="text-[#ccff00] text-xs font-black uppercase tracking-[0.2em] mb-3 flex items-center justify-center gap-2">
          <img
              src={DumbleRolate}
              alt="DumbleRolate"
              className="w-4 h-4 object-cover"
            />
          Our Trainers
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight leading-tight">
          We Provide <span className="text-[#ccff00]">Expert</span> <br /> Fitness Trainers
        </h2>
      </div>

      {/* Left-to-Right Side-by-Side Grid Layer Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10">
        {trainersData.map((trainer) => (
          <div key={trainer.id} className="flex flex-col items-center group">
            {/* Image Wrapper Frame Container with neon border accents */}
            <div className="w-full h-[400px] rounded-2xl overflow-hidden border-[3px] border-[#ccff00] bg-[#151b24] relative shadow-2xl">
              {trainer.image ? (
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs uppercase text-gray-500 font-bold bg-[#1a232f]">
                  [Insert Photo: {trainer.name}]
                </div>
              )}

              {/* Float Card Left-Border Neon Block Accent Bar */}
              <div className="absolute left-0 top-1/4 w-1.5 h-20 bg-[#ccff00] rounded-r-md"></div>
            </div>

            {/* Trainer Identity Subtitle Info Text Box Typography */}
            <div className="text-center mt-5">
              <h3 className="text-white text-xl font-black uppercase tracking-wider">{trainer.name}</h3>
              <p className="text-[#ccff00] text-xs font-bold uppercase tracking-widest mt-1">{trainer.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Trainers;