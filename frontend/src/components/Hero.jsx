import React, { useState, useEffect } from 'react';

const SLIDE_COUNT = 5;

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDE_COUNT);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full bg-black select-none font-serif overflow-hidden">

      {/* Pure black hero text area - no images at all */}
      <div className="relative z-10 flex flex-col items-start justify-center min-h-[260px] sm:min-h-[300px] lg:min-h-[340px] px-6 sm:px-14 lg:px-28 py-10 sm:py-14">

        {/* Slide number indicators – large screens only */}
        <div className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center space-y-4 text-white font-sans text-[11px] font-bold">
          <div className="w-[1px] h-14 bg-white/20 relative">
            <div
              className="absolute top-0 left-0 w-full bg-[#c5a880] transition-all duration-500 ease-in-out"
              style={{
                height: `${100 / SLIDE_COUNT}%`,
                top: `${(100 / SLIDE_COUNT) * currentSlide}%`
              }}
            />
          </div>
          {Array.from({ length: SLIDE_COUNT }).map((_, index) => (
            <span
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`cursor-pointer transition-colors duration-500 ${index === currentSlide ? 'text-[#c5a880]' : 'text-white/35'}`}
            >
              {index + 1 < 10 ? `0${index + 1}` : index + 1}
            </span>
          ))}
        </div>

        {/* Text Content */}
        <div className="space-y-4 max-w-xl">
          <span className="block uppercase tracking-[0.22em] text-[#c5a880] text-[10px] sm:text-[11px] font-sans font-extrabold">
            THE DISTRICT OF STYLE
          </span>
          <h1 className="text-[36px] sm:text-[50px] lg:text-[62px] leading-[1.08] font-normal tracking-wide font-heading text-white">
            Built For Men<br />Who Lead.
          </h1>
          <div className="w-20 h-[1px] bg-white/20" />
          <p className="text-[13px] sm:text-[15px] text-white/60 font-sans leading-relaxed max-w-sm sm:max-w-md">
            Timeless designs. Premium fabrics. Made for every version of you.
          </p>
          <div className="pt-2">
            <button
              onClick={() => {
                const target = document.getElementById('new-arrivals');
                if (target) target.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-7 sm:px-9 py-3 bg-[#c5a880] hover:bg-[#b0936c] text-black font-sans text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest transition-colors duration-300 shadow-lg"
            >
              EXPLORE COLLECTION
            </button>
          </div>
        </div>

        {/* Mobile dot navigation */}
        <div className="flex items-center space-x-2 pt-6 lg:hidden">
          {Array.from({ length: SLIDE_COUNT }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`rounded-full transition-all duration-300 ${index === currentSlide ? 'w-5 h-2 bg-[#c5a880]' : 'w-2 h-2 bg-white/30'}`}
            />
          ))}
        </div>
      </div>

    </section>
  );
};

export default Hero;
