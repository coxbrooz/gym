
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Sparkles, Megaphone, Users, Calendar } from "lucide-react";

const slides = [
  {
    image: "https://i0.wp.com/imprimatur.co.ke/wp-content/uploads/2025/03/campaign-creators-RSc6D7bO0fA-unsplash.jpg?resize=1500%2C961&ssl=1",
    title: "Leading Financial Services in Kenya",
    subtitle: "Imprimatur Kenya - Your Trusted Partner for Investment Management & Corporate Finance",
    icon: Users
  },
  {
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    title: "Premier Investment Management", 
    subtitle: "Expert portfolio management and wealth creation strategies for Kenya and East Africa",
    icon: Sparkles
  },
  {
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    title: "Corporate Finance Solutions",
    subtitle: "Comprehensive corporate advisory and financial solutions for businesses in Kenya",
    icon: Megaphone
  }
];

import "./Hero.css";

export const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Modern gradient background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 opacity-90"></div>
      
      {/* Animated mesh gradient */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 animate-gradient-shift"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-400/30 to-blue-600/30 rounded-full animate-morphing filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-400/30 to-pink-600/30 rounded-full animate-morphing filter blur-3xl animation-delay-2000"></div>
      </div>

      {slides.map((slide, index) => {
        const IconComponent = slide.icon;
        return (
          <div
            key={index}
              className={`absolute inset-0 transition-all duration-1000 ${
                index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
              }`}
            >
              <div
                className={`absolute inset-0 bg-cover bg-center bg-no-repeat transform transition-transform duration-1000 hero-background ${index === currentSlide ? "hero-bg-active" : "hero-bg-inactive"}`}
                data-bg={slide.image}
              />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-purple-900/70 to-slate-800/90" />
            <div className="relative h-full flex items-center justify-center text-center text-white z-10">
              <div className="max-w-6xl px-8">
                <div className="mb-8 hero-icon">
                  <div className="relative inline-block">
                    <IconComponent className="h-20 w-20 mx-auto text-cyan-400 drop-shadow-2xl animate-float" />
                    <div className="absolute inset-0 h-20 w-20 mx-auto bg-cyan-400/20 rounded-full animate-ping"></div>
                  </div>
                </div>
                <h1 className="text-6xl md:text-8xl font-black mb-8 hero-title tracking-tight">
                  <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent drop-shadow-2xl">
                    {slide.title}
                  </span>
                </h1>
                <p className="text-2xl md:text-3xl mb-12 hero-subtitle font-light tracking-wide">
                  <span className="bg-gradient-to-r from-cyan-100 to-blue-100 bg-clip-text text-transparent">
                    {slide.subtitle}
                  </span>
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                  <button className="hero-button group relative px-12 py-4 rounded-2xl text-lg font-bold transition-all duration-500 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 animate-gradient-shift"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <span className="relative flex items-center gap-3 text-white">
                      Work With Us
                      <Sparkles className="h-5 w-5 animate-spin group-hover:animate-pulse" />
                    </span>
                    <div className="absolute inset-0 rounded-2xl animate-glass-shine"></div>
                  </button>
                  <button className="hero-button group relative px-12 py-4 rounded-2xl text-lg font-bold transition-all duration-500 overflow-hidden border-2 border-white/30 glass-effect hover:border-white/50">
                    <span className="relative flex items-center gap-3 text-white group-hover:text-cyan-200">
                      View Portfolio
                      <Calendar className="h-5 w-5 group-hover:animate-bounce" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Modern navigation buttons */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        title="Previous slide"
        className="absolute left-8 top-1/2 transform -translate-y-1/2 glass-effect hover:bg-white/20 text-white p-4 rounded-full transition-all duration-300 hover:scale-110 group"
      >
        <ChevronLeft className="h-6 w-6 group-hover:animate-pulse" />
      </button>
      
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        title="Next slide"
        className="absolute right-8 top-1/2 transform -translate-y-1/2 glass-effect hover:bg-white/20 text-white p-4 rounded-full transition-all duration-300 hover:scale-110 group"
      >
        <ChevronRight className="h-6 w-6 group-hover:animate-pulse" />
      </button>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            title={`Go to slide ${index + 1}`}
            aria-label={`Go to slide ${index + 1}`}
            className={`transition-all duration-500 rounded-full ${
              index === currentSlide 
                ? "w-12 h-3 bg-gradient-to-r from-cyan-400 to-blue-500 animate-neon-glow" 
                : "w-3 h-3 bg-white/50 hover:bg-white/75 hover:scale-125"
            }`}
          />
        ))}
      </div>
    </section>
  );
};
