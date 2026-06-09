// import React from 'react';
import DumbleRolate from "../assets/DUMBLE ROLATE.png";

const Reviews = () => {
  const reviewsData = [
    {
      id: 1,
      name: "Cameron Williamson",
      role: "Gym Member",
      rating: 5,
      reviewText: "The fitness community is amazing. I have seen real improvement in my strength and overall fitness."
    },
    {
      id: 2,
      name: "Savannah Alexander",
      role: "Fitness Enthusiast",
      rating: 5,
      reviewText: "I was new to fitness, but they made me feel right at home. I love how every class is both challenging and fun."
    },
    {
      id: 3,
      name: "Cameron Greenlewis",
      role: "Gym Member",
      rating: 5,
      reviewText: "The trainers are knowledgeable and supportive. I have seen real improvements in my strength and overall fitness."
    },
    {
      id: 4,
      name: "Darlene Robertson",
      role: "Fitness Enthusiast",
      rating: 5,
      reviewText: "The fitness community is amazing. I have seen real improvement in my strength and overall fitness."
    }
  ];

  return (
    <section className="bg-[#11161d] py-24 px-6 relative overflow-hidden">
      {/* Giant background watermark text */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center text-white/[0.02] text-7xl md:text-9xl font-black uppercase tracking-[0.15em] pointer-events-none select-none opacity-10"
      style={{
                WebkitTextStroke: "2px white",
                fill: "transparent",
                color: "transparent",
              }}>
        REVIEW
      </div>

      {/* Main Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
        <div className="text-[#ccff00] text-xs font-black uppercase tracking-[0.25em] mb-3 flex items-center justify-center gap-2">
          <img
              src={DumbleRolate}
              alt="DumbleRolate"
              className="w-4 h-4 object-cover"
            />
          Clint Testimonials
        </div>
        <h2 className="text-3xl md:text-[2.6rem] font-black text-white uppercase tracking-tight leading-[1.15]">
          What Our <span className="text-[#ccff00]">Clients Say</span> <br /> About Us
        </h2>
      </div>

      {/* Grid Layout of Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto relative z-10">
        {reviewsData.map((card) => (
          <div 
            key={card.id} 
            className="bg-[#3e560d] rounded-2xl p-8 shadow-[0_10px_20px_rgba(0,0,0,0.5)] flex flex-col justify-start min-h-[350px] transition-transform duration-300 hover:scale-[1.03]"
          >
            {/* Top Identity Block */}
            <div className="text-left mb-6">
              <span className="text-white text-xl md:text-[1.3rem] font-black uppercase tracking-wider leading-tight block mb-2">
                {card.name}
              </span>
              <span className="text-[#ccff00] text-[10px] font-bold uppercase tracking-[0.15em] leading-none">
                {card.role}
              </span>
            </div>

            {/* Stars Row */}
            <div className="flex items-center gap-1.5 text-yellow-400 mb-6 border-b border-white/10 pb-4">
              {[...Array(card.rating)].map((_, starIdx) => (
                <span key={starIdx} className="text-lg">★</span>
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-white text-xs md:text-[14px] font-bold tracking-wider leading-relaxed text-left max-w-xs mx-auto">
              "{card.reviewText}"
            </p>

          </div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;