// import React from 'react';

import jasmineImg from '../assets/IMAGE.png';
import marcoImg from '../assets/IMAGE (1).png';
import cintyaImg from '../assets/IMAGE (2).png';
import andersonImg from '../assets/IMAGE (3).png';
import anaImg from '../assets/IMAGE (4).png';
import DumbleRolate from "../assets/DUMBLE ROLATE.png";

const Blog = () => {
  // 2. Updated array of objects containing names and imported image variables
  const cards = [
    { name: "Jasmine Light", image: jasmineImg },
    { name: "Marco Gragor", image: marcoImg },
    { name: "Cintya Blance", image: cintyaImg },
    { name: "Anderson Joy", image: andersonImg },
    { name: "Ana Joardan", image: anaImg }
  ];

  return (
    <section className="bg-[#11161d] py-24 px-6 relative overflow-hidden">
      {/* Background Watermark Header Text Overlay */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center text-white/[0.02] text-7xl md:text-9xl font-black uppercase tracking-[0.1em] pointer-events-none select-none opacity-10"
      style={{
                WebkitTextStroke: "2px white",
                fill: "transparent",
                color: "transparent",
              }}>
         BLOG
      </div>

      <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
        <div className="text-[#ccff00] text-xs font-black uppercase tracking-[0.2em] mb-3 flex items-center justify-center gap-2">
          <img
              src={DumbleRolate}
              alt="DumbleRolate"
              className="w-4 h-4 object-cover"
            />
          Latest Post
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight leading-tight">
          Stay Informed With <span className="text-[#ccff00]">Our Latest</span> <br /> Articles
        </h2>
      </div>

      {/* Symmetric Left-to-Right Horizontal Card Row Matrix Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 max-w-7xl mx-auto relative z-10">
        {cards.map((item, index) => (
          <div 
            key={index} 
            className="border-[3px] border-[#ccff00] rounded-2xl overflow-hidden bg-[#151b24] flex flex-col justify-between group cursor-pointer hover:scale-[1.03] transition-all duration-300 shadow-xl"
          >
            {/* Image Canvas Box container wrapper height control block */}
            <div className="h-[340px] w-full overflow-hidden bg-slate-900 relative">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            
            {/* Footer Olive-Green Solid Caption Header Banner block bottom alignment layout */}
            <div className="bg-[#657f00] text-center py-3.5 text-white font-black text-sm uppercase tracking-wide border-t border-[#ccff00]/30">
              {item.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;