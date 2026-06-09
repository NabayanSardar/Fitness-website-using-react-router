// import React from 'react';
// import Membership from "../assets/MEMBERSHIP.png";

// const MembershipOffer = () => {
//   return (
//     <section className="max-w-7xl mx-auto my-16 px-4">
//       <div className="bg-[#151b24] rounded-2xl border border-gray-800 overflow-hidden relative p-8 md:p-16 lg:p-20 flex flex-col md:flex-row items-center justify-between shadow-2xl">
        
//         {/* Dynamic Studio Ambient Background Box Layering */}
//         <div className="absolute inset-0 bg-black/60 z-10"></div>
//         <div className="absolute inset-0 bg-[#0d1218] flex items-center justify-center text-gray-800 text-sm font-bold uppercase tracking-widest pointer-events-none select-none">
//           <img
//               src={Membership}
//               alt="Membership"
//               className="w-full h-full object-cover"
//             />
//         </div>

//         {/* Left Composite Section Visual Placeholder */}
//         <div className="w-full md:w-1/2 z-20 hidden md:flex items-center justify-center text-gray-500 font-black uppercase text-xs tracking-wider h-[320px] bg-black/30 rounded-xl border border-gray-800/60">
//            [Image Asset Display: Couple Holding Dumbbells]
//         </div>

//         {/* Right Content Execution Details */}
//         <div className="w-full md:w-1/2 z-20 text-left md:pl-16 relative">
//           <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-none mb-4">
//             Get 30% Off In <br />
//             <span className="text-[#ccff00]">STAYFIT</span>
//           </h2>

//           <ul className="space-y-3.5 my-8">
//             <li className="text-gray-200 text-xs md:text-sm font-semibold flex items-center gap-2.5">
//               <span className="text-[#ccff00] font-bold">➔</span> Unlimited Access to All Gym Facilities
//             </li>
//             <li className="text-gray-200 text-xs md:text-sm font-semibold flex items-center gap-2.5">
//               <span className="text-[#ccff00] font-bold">➔</span> Book a Personal Training Session
//             </li>
//             <li className="text-gray-200 text-xs md:text-sm font-semibold flex items-center gap-2.5">
//               <span className="text-[#ccff00] font-bold">➔</span> Experience the Best in Fitness
//             </li>
//           </ul>

//           <button className="bg-[#ccff00] text-black font-black text-xs uppercase tracking-widest px-8 py-4 rounded-md hover:bg-white transition-colors duration-300 shadow-xl">
//             Get Membership
//           </button>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default MembershipOffer;

// import React from 'react';
// Make sure this file exists in your assets directory exactly as spelled
import MembershipBg from "../assets/MEMBERSHIP.png";

const MembershipOffer = () => {
  return (
    <>
    <section className="w-full bg-[#11161d] py-16 px-4 md:px-12">
      {/* Main Banner Container card structure matching CTA UI.JPG:
        - 'bg-cover bg-center bg-no-repeat' ensures the picture completely fills the card dimensions.
        - 'overflow-hidden' clips the background image to the 'rounded-2xl' corners.
      */}
      <div 
        className="max-w-7xl mx-auto min-h-[460px] md:min-h-[520px] rounded-2xl overflow-hidden relative flex items-center justify-end px-6 md:px-16 lg:px-24 bg-cover bg-center bg-no-repeat shadow-2xl"
        style={{ backgroundImage: `url(${MembershipBg})` }}
      >
        
        {/* Dark subtle overlay layer inside the card to keep text perfectly readable against the background */}
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        {/* Right-aligned Content Block */}
        <div className="w-full md:max-w-md lg:max-w-lg z-10 text-left py-12 relative">
          
          {/* Header Title */}
          <h2 className="text-4xl md:text-[2.75rem] font-black text-white uppercase tracking-wider leading-[1.1] mb-6">
            Get 30% Off In <br />
            <span className="text-[#ccff00] tracking-widest">STAYFIT</span>
          </h2>

          {/* Feature List Points */}
          <ul className="space-y-4 my-8">
            <li className="text-white text-sm md:text-base font-bold uppercase tracking-wide flex items-center gap-3">
              <span className="text-[#ccff00] text-lg font-black">→</span> 
              <span>Unlimited Access to All Gym Facilities</span>
            </li>
            <li className="text-white text-sm md:text-base font-bold uppercase tracking-wide flex items-center gap-3">
              <span className="text-[#ccff00] text-lg font-black">→</span> 
              <span>Book a Personal Training Session</span>
            </li>
            <li className="text-white text-sm md:text-base font-bold uppercase tracking-wide flex items-center gap-3">
              <span className="text-[#ccff00] text-lg font-black">→</span> 
              <span>Experience the Best in Fitness</span>
            </li>
          </ul>

          {/* Action Call Button */}
          <button className="bg-[#ccff00] text-black font-black text-xs md:text-sm uppercase tracking-widest px-8 py-3.5 hover:bg-white transition-all duration-300 shadow-xl rounded-sm mt-2">
            Get Membership
          </button>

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

export default MembershipOffer;