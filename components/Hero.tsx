
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://picsum.photos/id/107/1920/1080" 
          alt="Bridal Men Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/40" />
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h2 className="text-[12px] uppercase tracking-[0.5em] text-[#d4af37] mb-6 font-semibold animate-pulse">
          Crafting Legacies Since 1995
        </h2>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight tracking-tight">
          Where <span className="italic">Tradition</span> Meets <span className="text-[#d4af37]">Splendor</span>
        </h1>
        <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Experience the pinnacle of men's bridal fashion. Custom-tailored masterpieces for the groom who demands excellence.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a 
            href="#collection"
            className="px-10 py-4 bg-[#d4af37] text-black font-bold uppercase tracking-widest text-sm hover:bg-[#b8952c] transition-all transform hover:scale-105 active:scale-95 inline-block"
          >
            Explore Collection
          </a>
          <button className="px-10 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all">
            Book Appointment
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <div className="w-[1px] h-16 bg-white" />
      </div>
    </section>
  );
};

export default Hero;
