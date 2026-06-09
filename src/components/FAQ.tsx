// import React from 'react';
import DumbleRolate from "../assets/DUMBLE ROLATE.png";
import FAQ1 from "../assets/FAQ IMG 1.png";
import FAQ2 from "../assets/FAQ IMG 2.png";

const FAQ = () => {
  const items = [
    "WHAT TYPES OF FITNESS CLASSES DO YOU OFFER ?",
    "DO I NEED TO BE A MEMBER TO ATTEND A CLASS ?",
    "WHAT IS YOUR CANCELEYCANCELETION FOR CLASSES ?",
    "WHAT SHOUD I BRING TO MY FIRST WORKOUT ?",
    "DO YOU HAVE ANY SPECIAL OFFERS FOR NEW MEMER ?"
  ];

  return (
    <section className="bg-[#11161d] py-24 px-8 md:px-16 lg:px-24 relative">
      <div className="absolute top-12 right-20 text-white/[0.01] text-9xl font-black uppercase tracking-wider pointer-events-none select-none opacity-10"
      style={{
                WebkitTextStroke: "2px white",
                fill: "transparent",
                color: "transparent",
              }}>
        FAQS
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left Double Stack Image Asset Layout */}
        <div className="lg:col-span-5 relative h-[460px] w-full flex items-center justify-center">
          {/* Vertical Lime Decorative Sidebar */}
          <div className="absolute left-0 top-12 w-2.5 h-32 bg-[#ccff00] rounded-full hidden sm:block"></div>
          
          <div className="w-[85%] h-[380px] bg-[#161e27] border border-gray-800 rounded-xl flex items-center justify-center text-gray-500 shadow-xl">
            <img
              src={FAQ1}
              alt="FAQ1"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[55%] h-[180px] bg-[#1a232e] border-[5px] border-[#11161d] rounded-xl absolute bottom-0 left-6 flex items-center justify-center text-gray-500 shadow-2xl">
            <img
              src={FAQ2}
              alt="FAQ2"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Hand Content Accordion Block */}
        <div className="lg:col-span-7">
          <div className="text-[#ccff00] text-xs font-black uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
            <img
              src={DumbleRolate}
              alt="DumbleRolate"
              className="w-4 h-4 object-cover"
            />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl md:text-[40px] font-black text-white uppercase tracking-tight leading-[1.1] mb-8">
            Answer To Your <span className="text-[#ccff00]">Most <br />Common</span> Questions
          </h2>

          <div className="space-y-3">
            {items.map((question, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-lg p-4 flex items-center justify-between cursor-pointer shadow-md hover:bg-gray-100 transition-all duration-200 group"
              >
                <span className="text-black font-black text-xs md:text-sm tracking-wide uppercase pr-4">
                  {question}
                </span>
                <span className="text-black font-extrabold text-sm transition-transform duration-200 group-hover:translate-y-0.5">▼</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQ;