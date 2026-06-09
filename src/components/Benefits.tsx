// // import React from "react";
// // import DumbleRolate from "../assets/DUMBLE ROLATE.png";

// // const WhyChooseUs = () => {
// //   const features = [
// //     {
// //       id: "01",
// //       title: "Personalized Fitness Plans",
// //       description:
// //         "We tailor every workout to fit your unique goals and fitness level ensuring that you make the most progress.",
// //       isActive: true, // Highlights the first number with the neon yellow background
// //     },
// //     {
// //       id: "02",
// //       title: "Results-driven focus",
// //       description:
// //         "Everything we do is designed to help you achieve measurable results, whether you're aiming for weight loss.",
// //       isActive: false,
// //     },
// //     {
// //       id: "03",
// //       title: "State-of-the-art equipment",
// //       description:
// //         "We provide the latest in gym equipment, from cardio machines to free weights, designed to support every type.",
// //       isActive: false,
// //     },
// //   ];

// //   return (
// //     <section className="min-h-screen w-full bg-[#111622] text-white flex items-center justify-center py-16 px-6 md:px-12 lg:px-24 font-sans selection:bg-[#CCFF00] selection:text-black">
// //       <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
// //         {/* LEFT COLUMN: Content */}
// //         <div className="lg:col-span-6 space-y-8">
// //           {/* Header section */}
// //           <div className="space-y-4 relative">
// //             {/* Outline Background "WHY US" Text */}
// //             <div
// //               className="absolute -top-10 left-0 text-7xl md:text-8xl font-black uppercase tracking-wider opacity-10 pointer-events-none select-none"
// //               style={{
// //                 WebkitTextStroke: "2px white",
// //                 fill: "transparent",
// //                 color: "transparent",
// //               }}
// //             >
// //               Why Us
// //             </div>

// //             <div className="flex items-center gap-2 text-[#CCFF00] font-semibold text-sm md:text-base tracking-wide uppercase">
// //               <img
// //                 src={DumbleRolate}
// //                 alt="DumbleRolate"
// //                 className="w-4 h-4 object-cover"
// //               />
// //               <span>Why Choose Us</span>
// //             </div>

// //             <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight uppercase max-w-xl">
// //               Elevate Fitness With The{" "}
// //               <span className="text-[#CCFF00]">Best Way</span> Possible
// //             </h2>

// //             <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl">
// //               We offer a fitness journey that's tailored to your goals,
// //               supported by professional trainers and a welcoming community.
// //               Whether it's weight loss, strength building, or overall wellness,
// //               our proven methods.
// //             </p>
// //           </div>

// //           {/* Features List */}
// //           <div className="space-y-6 pt-4">
// //             {features.map((feature) => (
// //               <div
// //                 key={feature.id}
// //                 className="flex gap-5 items-start max-w-xl group"
// //               >
// //                 {/* Number Circle */}
// //                 <div
// //                   className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-colors duration-300 ${
// //                     feature.isActive
// //                       ? "bg-[#CCFF00] text-black"
// //                       : "bg-[#1a2333] text-gray-400 border border-gray-800 group-hover:border-gray-600"
// //                   }`}
// //                 >
// //                   {feature.id}
// //                 </div>

// //                 {/* Text Context */}
// //                 <div className="space-y-1">
// //                   <h3 className="text-[#CCFF00] font-semibold text-base md:text-lg">
// //                     {feature.title}
// //                   </h3>
// //                   <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
// //                     {feature.description}
// //                   </p>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>

// //         {/* RIGHT COLUMN: Grid Bento Box Gallery */}
// //         <div className="lg:col-span-6 grid grid-cols-2 gap-4 h-[500px] md:h-[600px] w-full">
// //           {/* Big Left Image (Deadlift) */}
// //           <div className="row-span-2 relative rounded-2xl overflow-hidden border border-gray-800/50">
// //             <img
// //               src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop"
// //               alt="Bodybuilder performing a heavy deadlift"
// //               className="w-full h-full object-cover brightness-90 contrast-110"
// //             />
// //             <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
// //           </div>

// //           {/* Top Right Image (Bicep Curl Side View) */}
// //           <div className="relative rounded-2xl overflow-hidden border border-gray-800/50">
// //             <img
// //               src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop"
// //               alt="Athlete doing bicep curls"
// //               className="w-full h-full object-cover brightness-75 contrast-125"
// //             />
// //             <div className="absolute inset-0 bg-gradient-to-tr from-[#111622]/20 via-transparent to-transparent"></div>
// //           </div>

// //           {/* Bottom Right Image (Trainer standing / Female seated curl split layout) */}
// //           {/* To perfectly recreate the 4-panel look inside a 3-box bento container, we use a flex nested layout for the final grid slot */}
// //           <div className="grid grid-rows-2 gap-4">
// //             {/* Standing Trainer */}
// //             <div className="relative rounded-2xl overflow-hidden border border-gray-800/50">
// //               <img
// //                 src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop"
// //                 alt="Trainer standing in gym setting"
// //                 className="w-full h-full object-cover object-top brightness-90"
// //               />
// //             </div>

// //             {/* Female Dumbbell Curl */}
// //             <div className="relative rounded-2xl overflow-hidden border border-gray-800/50">
// //               <img
// //                 src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop"
// //                 alt="Woman performing seated dumbbell curls"
// //                 className="w-full h-full object-cover brightness-90"
// //               />
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default WhyChooseUs;

// // import React from 'react';
// // import DumbleRolate from "../assets/DUMBLE ROLATE.png";

// // const WhyChooseUs = () => {
// //   const features = [
// //     {
// //       id: '01',
// //       title: 'Personalized Fitness Plans',
// //       description: 'We tailor every workout to fit your unique goals and fitness level ensuring that you make the most progress.',
// //       isActive: true,
// //     },
// //     {
// //       id: '02',
// //       title: 'Results-driven focus',
// //       description: 'Everything we do is designed to help you achieve measurable results, whether you\'re aiming for weight loss.',
// //       isActive: false,
// //     },
// //     {
// //       id: '03',
// //       title: 'State-of-the-art equipment',
// //       description: 'We provide the latest in gym equipment, from cardio machines to free weights, designed to support every type.',
// //       isActive: false,
// //     },
// //   ];

// //   return (
// //     <section className="min-h-screen w-full bg-[#111622] text-white flex items-center justify-center py-16 px-6 md:px-12 lg:px-24 font-sans selection:bg-[#CCFF00] selection:text-black">
// //       <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
// //         {/* LEFT COLUMN: Content */}
// //         <div className="lg:col-span-6 space-y-8">
// //           {/* Header section */}
// //           <div className="space-y-4 relative">
// //             {/* Outline Background "WHY US" Text */}
// //             <div
// //               className="absolute -top-10 left-0 text-7xl md:text-8xl font-black uppercase tracking-wider opacity-10 pointer-events-none select-none"
// //               style={{
// //                 WebkitTextStroke: '2px white',
// //                 fill: 'transparent',
// //                 color: 'transparent',
// //               }}
// //             >
// //               Why Us
// //             </div>

// //             <div className="flex items-center gap-2 text-[#CCFF00] font-semibold text-sm md:text-base tracking-wide uppercase">
// //               <img
// //                 src={DumbleRolate}
// //                 alt="DumbleRolate"
// //                 className="w-4 h-4 object-cover"
// //               />
// //               <span>Why Choose Us</span>
// //             </div>

// //             <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight uppercase max-w-xl">
// //               Elevate Fitness With The <span className="text-[#CCFF00]">Best Way</span> Possible
// //             </h2>

// //             <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl">
// //               We offer a fitness journey that's tailored to your goals,
// //               supported by professional trainers and a welcoming community.
// //               Whether it's weight loss, strength building, or overall wellness,
// //               our proven methods.
// //             </p>
// //           </div>

// //           {/* Features List */}
// //           <div className="space-y-6 pt-4">
// //             {features.map((feature) => (
// //               <div
// //                 key={feature.id}
// //                 className="flex gap-5 items-start max-w-xl group"
// //               >
// //                 {/* Number Circle */}
// //                 <div
// //                   className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-colors duration-300 ${
// //                     feature.isActive
// //                       ? 'bg-[#CCFF00] text-black'
// //                       : 'bg-[#1a2333] text-gray-400 border border-gray-800 group-hover:border-gray-600'
// //                   }`}
// //                 >
// //                   {feature.id}
// //                 </div>

// //                 {/* Text Context */}
// //                 <div className="space-y-1">
// //                   <h3 className="text-[#CCFF00] font-semibold text-base md:text-lg">
// //                     {feature.title}
// //                   </h3>
// //                   <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
// //                     {feature.description}
// //                   </p>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>

// //         {/* RIGHT COLUMN: Grid Bento Box Gallery */}
// //         <div className="lg:col-span-6 grid grid-cols-2 gap-4 h-[500px] md:h-[600px] w-full">
// //           {/* Big Left Image (Deadlift) */}
// //           <div className="row-span-2 relative rounded-2xl overflow-hidden border border-gray-800/50">
// //             <img
// //               src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop"
// //               alt="Bodybuilder performing a heavy deadlift"
// //               className="w-full h-full object-cover brightness-90 contrast-110"
// //             />
// //             <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
// //           </div>

// //           {/* Top Right Image (Bicep Curl Side View) */}
// //           <div className="relative rounded-2xl overflow-hidden border border-gray-800/50">
// //             <img
// //               src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop"
// //               alt="Athlete doing bicep curls"
// //               className="w-full h-full object-cover brightness-75 contrast-125"
// //             />
// //             <div className="absolute inset-0 bg-gradient-to-tr from-[#111622]/20 via-transparent to-transparent" />
// //           </div>

// //           {/* Bottom Right Image (Trainer standing / Female seated curl split layout) */}
// //           <div className="grid grid-rows-2 gap-4">
// //             {/* Standing Trainer */}
// //             <div className="relative rounded-2xl overflow-hidden border border-gray-800/50">
// //               <img
// //                 src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop"
// //                 alt="Trainer standing in gym setting"
// //                 className="w-full h-full object-cover object-top brightness-90"
// //               />
// //             </div>

// //             {/* Female Dumbbell Curl */}
// //             <div className="relative rounded-2xl overflow-hidden border border-gray-800/50">
// //               <img
// //                 src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop"
// //                 alt="Woman performing seated dumbbell curls"
// //                 className="w-full h-full object-cover brightness-90"
// //               />
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default WhyChooseUs;

// import React from 'react';
// import DumbleRolate from "../assets/DUMBLE ROLATE.png";

// const WhyChooseUs = () => {
//   const features = [
//     {
//       id: "01",
//       title: "Personalized Fitness Plans",
//       description: "We tailor every workout to fit your unique goals and fitness level ensuring that you make the most progress.",
//       isActive: true,
//     },
//     {
//       id: "02",
//       title: "Results-driven focus",
//       description: "Everything we do is designed to help you achieve measurable results, whether you're aiming for weight loss.",
//       isActive: false,
//     },
//     {
//       id: "03",
//       title: "State-of-the-art equipment",
//       description: "We provide the latest in gym equipment, from cardio machines to free weights, designed to support every type.",
//       isActive: false,
//     },
//   ];

//   return (
//     <section className="min-h-screen w-full bg-[#111622] text-white flex items-center justify-center py-16 px-6 md:px-12 lg:px-24 font-sans selection:bg-[#CCFF00] selection:text-black">
//       <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
//         {/* LEFT COLUMN: Content */}
//         <div className="lg:col-span-6 space-y-8">
//           {/* Header section */}
//           <div className="space-y-4 relative">
//             {/* Outline Background "WHY US" Text */}
//             <div
//               className="absolute -top-10 left-0 text-7xl md:text-8xl font-black uppercase tracking-wider opacity-10 pointer-events-none select-none"
//               style={{
//                 WebkitTextStroke: "2px white",
//                 fill: "transparent",
//                 color: "transparent",
//               }}
//             >
//               Why Us
//             </div>

//             <div className="flex items-center gap-2 text-[#CCFF00] font-semibold text-sm md:text-base tracking-wide uppercase">
//               <img 
//                 src={DumbleRolate} 
//                 alt="DumbleRolate" 
//                 className="w-4 h-4 object-cover"
//               />
//               <span>Why Choose Us</span>
//             </div>

//             <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight uppercase max-w-xl">
//               Elevate Fitness With The <span className="text-[#CCFF00]">Best Way</span> <br /> Possible.
//             </h2>

//             <div className="flex gap-4 my-6">
//               <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl">
//                 We offer a fitness journey that's tailored to your goals, supported by professional trainers and a welcoming community. Whether it's weight loss, strength building, or overall wellness, our proven methods.
//               </p>
//             </div>
//           </div>

//           {/* Features List */}
//           <div className="space-y-6 pt-4">
//             {features.map((feature) => (
//               <div key={feature.id} className="flex gap-5 items-start max-w-xl group">
//                 {/* Number Circle */}
//                 <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shrink-0 transition duration-300 ${feature.isActive ? 'bg-[#CCFF00] text-black' : 'bg-[#1a2333] text-gray-400 border border-gray-800 group-hover:border-gray-600'}`}>
//                   {feature.id}
//                 </div>

//                 {/* Text Context */}
//                 <div className="space-y-1">
//                   <div className="text-[#CCFF00] font-semibold text-base md:text-lg">{feature.title}</div>
//                   <div className="text-gray-400 text-xs md:text-sm leading-normal">{feature.description}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* RIGHT COLUMN: Grid Bento Box Gallery */}
//         <div className="lg:col-span-6 grid grid-cols-2 gap-4 h-[500px] md:h-[600px] w-full">
//           {/* Big Left Image (Deadlift) */}
//           <div className="row-span-2 relative rounded-2xl overflow-hidden border border-gray-800/50">
//             <img 
//               src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop" 
//               alt="Bodybuilder performing a heavy deadlift" 
//               className="w-full h-full object-cover brightness-90 contrast-110"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />
//           </div>

//           {/* Top Right Image (Bicep Curl Side View) */}
//           <div className="relative rounded-2xl overflow-hidden border border-gray-800/50">
//             <img 
//               src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop" 
//               alt="Athlete doing bicep curls" 
//               className="w-full h-full object-cover brightness-75 contrast-125"
//             />
//             <div className="absolute inset-0 bg-gradient-to-tr from-[#111622]/20 via-transparent to-transparent" />
//           </div>

//           {/* Bottom Right Image (Trainer standing / Female seated curl split layout) */}
//           <div className="grid grid-rows-2 gap-4">
//             {/* Standing Trainer */}
//             <div className="relative rounded-2xl overflow-hidden border border-gray-800/50">
//               <img 
//                 src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop" 
//                 alt="Trainer standing in gym setting" 
//                 className="w-full h-full object-cover object-top brightness-90"
//               />
//             </div>

//             {/* Female Dumbbell Curl */}
//             <div className="relative rounded-2xl overflow-hidden border border-gray-800/50">
//               <img 
//                 src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop" 
//                 alt="Woman performing seated dumbbell curls" 
//                 className="w-full h-full object-cover brightness-90"
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WhyChooseUs;

// import React from 'react';
import DumbleRolate from "../assets/DUMBLE ROLATE.png";

const WhyChooseUs = () => {
  const features = [
    {
      id: "01",
      title: "Personalized Fitness Plans",
      description: "We tailor every workout to fit your unique goals and fitness level ensuring that you make the most progress.",
      isActive: true,
    },
    {
      id: "02",
      title: "Results-driven focus",
      description: "Everything we do is designed to help you achieve measurable results, whether you're aiming for weight loss.",
      isActive: false,
    },
    {
      id: "03",
      title: "State-of-the-art equipment",
      description: "We provide the latest in gym equipment, from cardio machines to free weights, designed to support every type.",
      isActive: false,
    },
  ];

  return (
    <section className="min-h-screen w-full bg-[#11161d] text-white flex items-center justify-center py-16 px-6 md:px-12 lg:px-24 font-sans selection:bg-[#CCFF00] selection:text-black">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* LEFT COLUMN: Content */}
        <div className="lg:col-span-6 space-y-8">
          {/* Header section */}
          <div className="space-y-4 relative">
            {/* Outline Background "WHY US" Text */}
            <div
              className="absolute -top-10 left-0 text-7xl md:text-8xl font-black uppercase tracking-wider opacity-10 pointer-events-none select-none"
              style={{
                WebkitTextStroke: "2px white",
                fill: "transparent",
                color: "transparent",
              }}
            >
              Why Us
            </div>

            <div className="flex items-center gap-2 text-[#CCFF00] font-black text-xs md:text-sm tracking-widest uppercase">
              <img 
                src={DumbleRolate} 
                alt="DumbleRolate" 
                className="w-4 h-4 object-cover"
              />
              <span>Why Choose Us</span>
            </div>

            {/* Title updated to font-black layout style */}
            <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight uppercase max-w-xl text-white">
              Elevate Fitness With The <span className="text-[#CCFF00]">Best Way</span> <br /> Possible.
            </h2>

            {/* Paragraph updated to text-sm and leading-relaxed layout style */}
            <div className="flex gap-4 my-6">
              <p className="text-gray-400 text-sm max-w-md leading-relaxed">
                We offer a fitness journey that's tailored to your goals, supported by professional trainers and a welcoming community. Whether it's weight loss, strength building, or overall wellness, our proven methods.
              </p>
            </div>
          </div>

          {/* Features List */}
          <div className="space-y-6 pt-4">
            {features.map((feature) => (
              <div key={feature.id} className="flex gap-5 items-start max-w-xl group">
                {/* Number Circle */}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-lg shrink-0 transition duration-300 ${feature.isActive ? 'bg-[#CCFF00] text-black' : 'bg-[#1a2333] text-gray-400 border border-gray-800 group-hover:border-gray-600'}`}>
                  {feature.id}
                </div>

                {/* Text Context */}
                <div className="space-y-1">
                  <div className="text-white font-black text-base md:text-lg">{feature.title}</div>
                  <div className="text-gray-400 text-xs md:text-sm leading-relaxed">{feature.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Grid Bento Box Gallery */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-4 h-[500px] md:h-[600px] w-full">
          {/* Big Left Image (Deadlift) */}
          <div className="row-span-2 relative rounded-2xl overflow-hidden border border-gray-800/50">
            <img 
              src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop" 
              alt="Bodybuilder performing a heavy deadlift" 
              className="w-full h-full object-cover brightness-90 contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />
          </div>

          {/* Top Right Image (Bicep Curl Side View) */}
          <div className="relative rounded-2xl overflow-hidden border border-gray-800/50">
            <img 
              src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop" 
              alt="Athlete doing bicep curls" 
              className="w-full h-full object-cover brightness-75 contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#111622]/20 via-transparent to-transparent" />
          </div>

          {/* Bottom Right Image (Trainer standing / Female seated curl split layout) */}
          <div className="grid grid-rows-2 gap-4">
            {/* Standing Trainer */}
            <div className="relative rounded-2xl overflow-hidden border border-gray-800/50">
              <img 
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop" 
                alt="Trainer standing in gym setting" 
                className="w-full h-full object-cover object-top brightness-90"
              />
            </div>

            {/* Female Dumbbell Curl */}
            <div className="relative rounded-2xl overflow-hidden border border-gray-800/50">
              <img 
                src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop" 
                alt="Woman performing seated dumbbell curls" 
                className="w-full h-full object-cover brightness-90"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
