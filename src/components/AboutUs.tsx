// import React from "react";
// import CardHover0 from "../assets/CARD HOVER (0).png";
// import CardHover1 from "../assets/CARD HOVER (1).png";
// import CardHover2 from "../assets/CARD HOVER (2).png";
// import DumbleRolate from "../assets/DUMBLE ROLATE.png";

// const AboutUs = () => {
//   return (
//     <section className="bg-[#11161d] py-24 px-8 md:px-16 lg:px-24">
//       {/* Background Watermark Header Text Overlay */}
//       <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center text-white/[0.02] text-7xl md:text-9xl font-black uppercase tracking-[0.1em] pointer-events-none select-none opacity-10"
//       style={{
//                 WebkitTextStroke: "2px white",
//                 fill: "transparent",
//                 color: "transparent",
//               }}>
//          ABOUT US
//       </div>

//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
//         {/* Left Grid Layout Structure for Images */}
//         <div className="lg:col-span-6 relative h-[580px] w-full grid grid-cols-12 gap-4">
//           <div className="col-span-7 bg-[#171e28] rounded-xl overflow-hidden border border-gray-800 h-[380px] flex items-center justify-center text-gray-500 shadow-xl">
//             <img
//               src={CardHover0}
//               alt="CardHover0"
//               className="w-full h-full object-cover"
//             />
//           </div>
//           <div className="col-span-5 bg-[#171e28] rounded-xl overflow-hidden border border-gray-800 h-[260px] mt-10 flex items-center justify-center text-gray-500 shadow-xl">
//             <img
//               src={CardHover1}
//               alt="CardHover1"
//               className="w-full h-full object-cover"
//             />
//           </div>
//           <div className="col-span-9 col-start-2 -mt-28 bg-[#171e28] rounded-xl overflow-hidden border-4 border-[#11161d] h-[360px] flex items-center justify-center text-gray-500 shadow-2xl z-10">
//             <img
//               src={CardHover2}
//               alt="CardHover2"
//               className="w-full h-full object-cover"
//             />
//           </div>
//         </div>

//         {/* Right Content Meta Data Layout */}
//         <div className="lg:col-span-6">
//           <div className="flex items-center gap-2 text-[#ccff00] text-xs font-black uppercase tracking-[0.2em] mb-4">
//             <img
//               src={DumbleRolate}
//               alt="DumbleRolate"
//               className="w-4 h-4 object-cover"
//             />
//             About Us
//           </div>
//           <h2 className="text-4xl md:text-[44px] font-black text-white uppercase tracking-tight leading-[1.1] mb-5">
//             Empowering You To Achieve <br />
//             <span className="text-[#ccff00]">Your Fitness</span> Goals
//           </h2>
//           <p className="text-gray-400 text-sm md:text-[15px] leading-relaxed mb-10 max-w-xl">
//             We believe fitness is more than just a workout—it's a lifestyle.
//             With top-of-the-f- facilities, certified trainers, and a supportive
//             community, we're here to inspire and guide you every step of the
//             way.
//           </p>

//           {/* Features Navigation Grid Links */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-b border-gray-800/80 pb-10 mb-8">
//             <div className="group cursor-pointer">
//               <h4 className="text-white font-black text-base flex items-center gap-2 group-hover:text-[#ccff00] transition-colors">
//                 <span className="text-[#ccff00]">↗</span> Personal Trainer
//               </h4>
//               <p className="text-gray-500 text-xs mt-1.5 leading-normal">
//                 Achieve your fitness goals with the guidance of our certified
//                 trainers.
//               </p>
//             </div>
//             <div className="group cursor-pointer">
//               <h4 className="text-white font-black text-base flex items-center gap-2 group-hover:text-[#ccff00] transition-colors">
//                 <span className="text-[#ccff00]">↗</span> Cardio Programs
//               </h4>
//               <p className="text-gray-500 text-xs mt-1.5 leading-normal">
//                 From steady-state runs to interval sprints, our treadmill
//                 programs.
//               </p>
//             </div>
//             <div className="group cursor-pointer">
//               <h4 className="text-white font-black text-base flex items-center gap-2 group-hover:text-[#ccff00] transition-colors">
//                 <span className="text-[#ccff00]">↗</span> Quality Equipment
//               </h4>
//               <p className="text-gray-500 text-xs mt-1.5 leading-normal">
//                 Our gym is equipped with the latest cardio & strength machines.
//               </p>
//             </div>
//             <div className="group cursor-pointer">
//               <h4 className="text-white font-black text-base flex items-center gap-2 group-hover:text-[#ccff00] transition-colors">
//                 <span className="text-[#ccff00]">↗</span> Healthy Nutritions
//               </h4>
//               <p className="text-gray-500 text-xs mt-1.5 leading-normal">
//                 Fuel your fitness journey with cust omized meal plans for you.
//               </p>
//             </div>
//           </div>

//           <button className="bg-[#ccff00] text-black font-black text-xs uppercase tracking-widest px-8 py-3.5 hover:bg-white transition duration-300">
//             More About Us
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutUs;

// import React from "react";
import CardHover0 from "../assets/CARD HOVER (0).png";
import CardHover1 from "../assets/CARD HOVER (1).png";
import CardHover2 from "../assets/CARD HOVER (2).png";
import DumbleRolate from "../assets/DUMBLE ROLATE.png";

const AboutUs = () => {
  return (
    /* Added "relative" so the watermark text stays inside this section container */
    <section className="bg-[#11161d] py-24 px-8 md:px-16 lg:px-24 relative overflow-hidden">
      {/* Background Watermark Header Text Overlay (Moved to the Right) */}
      <div
        className="absolute top-12 right-4 md:right-12 text-right text-7xl md:text-9xl font-black uppercase tracking-[0.1em] pointer-events-none select-none opacity-20 z-0"
        style={{
          WebkitTextStroke: "1px rgba(255, 255, 255, 0.4)",
          WebkitTextFillColor: "transparent",
        }}
      >
        ABOUT US
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        {/* Left Grid Layout Structure for Images */}
        <div className="lg:col-span-6 relative h-[580px] w-full grid grid-cols-12 gap-4">
          <div className="col-span-7 bg-[#171e28] rounded-xl overflow-hidden border border-gray-800 h-[380px] flex items-center justify-center text-gray-500 shadow-xl">
            <img
              src={CardHover0}
              alt="CardHover0"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="col-span-5 bg-[#171e28] rounded-xl overflow-hidden border border-gray-800 h-[260px] mt-10 flex items-center justify-center text-gray-500 shadow-xl">
            <img
              src={CardHover1}
              alt="CardHover1"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="col-span-9 col-start-2 -mt-28 bg-[#171e28] rounded-xl overflow-hidden border-4 border-[#11161d] h-[360px] flex items-center justify-center text-gray-500 shadow-2xl z-10">
            <img
              src={CardHover2}
              alt="CardHover2"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Content Meta Data Layout */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-2 text-[#ccff00] text-xs font-black uppercase tracking-[0.2em] mb-4">
            <img
              src={DumbleRolate}
              alt="DumbleRolate"
              className="w-4 h-4 object-cover"
            />
            About Us
          </div>
          <h2 className="text-4xl md:text-[44px] font-black text-white uppercase tracking-tight leading-[1.1] mb-5">
            Empowering You To Achieve <br />
            <span className="text-[#ccff00]">Your Fitness</span> Goals
          </h2>
          <p className="text-gray-400 text-sm md:text-[15px] leading-relaxed mb-10 max-w-xl">
            We believe fitness is more than just a workout—it's a lifestyle.
            With top-of-the-line facilities, certified trainers, and a
            supportive community, we're here to inspire and guide you every step
            of the way.
          </p>

          {/* Features Navigation Grid Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-b border-gray-800/80 pb-10 mb-8">
            <div className="group cursor-pointer">
              <h4 className="text-white font-black text-base flex items-center gap-2 group-hover:text-[#ccff00] transition-colors">
                <span className="text-[#ccff00]">↗</span> Personal Trainer
              </h4>
              <p className="text-gray-500 text-xs mt-1.5 leading-normal">
                Achieve your fitness goals with the guidance of our certified
                trainers.
              </p>
            </div>
            <div className="group cursor-pointer">
              <h4 className="text-white font-black text-base flex items-center gap-2 group-hover:text-[#ccff00] transition-colors">
                <span className="text-[#ccff00]">↗</span> Cardio Programs
              </h4>
              <p className="text-gray-500 text-xs mt-1.5 leading-normal">
                From steady-state runs to interval sprints, our treadmill
                programs.
              </p>
            </div>
            <div className="group cursor-pointer">
              <h4 className="text-white font-black text-base flex items-center gap-2 group-hover:text-[#ccff00] transition-colors">
                <span className="text-[#ccff00]">↗</span> Quality Equipment
              </h4>
              <p className="text-gray-500 text-xs mt-1.5 leading-normal">
                Our gym is equipped with the latest cardio & strength machines.
              </p>
            </div>
            <div className="group cursor-pointer">
              <h4 className="text-white font-black text-base flex items-center gap-2 group-hover:text-[#ccff00] transition-colors">
                <span className="text-[#ccff00]">↗</span> Healthy Nutrition
              </h4>
              <p className="text-gray-500 text-xs mt-1.5 leading-normal">
                Fuel your fitness journey with customized meal plans for you.
              </p>
            </div>
          </div>

          <button className="bg-[#ccff00] text-black font-black text-xs uppercase tracking-widest px-8 py-3.5 hover:bg-white transition duration-300">
            More About Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
