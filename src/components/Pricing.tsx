// import React from 'react';
import DumbleRolate from "../assets/DUMBLE ROLATE.png";

const Pricing = () => {
  const cards = [
    { name: "Weekly Pass", price: "$99", cycle: "/week", popular: true },
    { name: "Monthly Pass", price: "$299", cycle: "/month", popular: false },
    { name: "Yearly Pass", price: "$999", cycle: "/year", popular: false }
  ];

  const coreList = [
    "Fitness Floor & Cardio",
    "30-Minute Consultation",
    "Club 360 Class",
    "50% Off On Guest Passes",
    "Staffed Hours Only"
  ];

  return (
    <section className="bg-[#11161d] py-24 px-8 md:px-16 lg:px-24 relative">
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center text-white/[0.02] text-7xl md:text-9xl font-black uppercase tracking-[0.15em] pointer-events-none select-none opacity-10"
      style={{
                WebkitTextStroke: "2px white",
                fill: "transparent",
                color: "transparent",
              }}>
        PRICING
      </div>

      <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
        <div className="text-[#ccff00] text-xs font-black uppercase tracking-[0.2em] mb-3 flex items-center justify-center gap-2">
          <img
              src={DumbleRolate}
              alt="DumbleRolate"
              className="w-4 h-4 object-cover"
            />
          Pricing Plan
        </div>
        <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight leading-tight">
          Transform Your Body With Our <br />
          <span className="text-[#ccff00]">Dynamic Fitness</span> Classes
        </h2>
      </div>

      {/* Plans Structured Layout Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10">
        {cards.map((card, index) => (
          <div 
            key={index} 
            className={`bg-[#151b24] rounded-2xl p-8 border relative flex flex-col justify-between transition duration-300 ${
              card.popular ? 'border-[#ccff00] shadow-lg' : 'border-gray-800/80'
            }`}
          >
            {card.popular && (
              <div 
                className="absolute top-0 right-6 bg-[#ccff00] text-black text-[9px] font-black uppercase tracking-widest px-1 py-4 rounded-b-md"
                style={{ writingMode: 'vertical-lr', textTransform: 'uppercase' }}
              >
                Most Popular
              </div>
            )}

            <div>
              <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-4">{card.name}</h3>
              <div className="flex items-baseline text-[#ccff00] mb-8">
                <span className="text-4xl font-black tracking-tight">{card.price}</span>
                <span className="text-gray-400 text-xs uppercase font-bold ml-1">{card.cycle}</span>
              </div>

              <ul className="space-y-4 mb-8">
                {coreList.map((item, idx) => (
                  <li key={idx} className="text-gray-300 text-xs md:text-sm flex items-center gap-3 font-medium">
                    <span className="text-[#ccff00] font-bold">➔</span> {item}
                  </li>
                ))}
              </ul>
            </div>

            <button className="w-full bg-[#ccff00] text-black font-black text-xs uppercase tracking-widest py-3.5 rounded-md hover:bg-white transition-colors duration-300">
              Get Membership
            </button>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 mt-14 text-xs font-semibold text-gray-400 tracking-wide">
        <span className="flex items-center gap-2">📅 Get 30 day free trial</span>
        <span className="flex items-center gap-2">💵 No any hidden fees pay</span>
        <span className="flex items-center gap-2">⏱ You can cancel anytime</span>
      </div>
    </section>
  );
};

export default Pricing;