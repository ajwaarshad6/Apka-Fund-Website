"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link"; 

// Slide Data with Custom Buttons & Links
const slides = [
  {
    id: 1,
    title: "Apka Fund",
    subtitle: "Your reliable partner in financial growth and secure funding strategies. We help you build a stable future.",
    image: "/slider-1.jpg", 
    buttonText: "Get Started Now",
    buttonLink: "/register"
  },
  {
    id: 2,
    title: "Grow Your Wealth",
    subtitle: "Expert analysis and strategic market trends to ensure your capital grows steadily over time.",
    image: "/slider-2.jpg",
    buttonText: "Explore Growth Plans",
    buttonLink: "/services"
  },
  {
    id: 3,
    title: "Secure Future",
    subtitle: "Transparency and trust in every transaction. Secure platforms for your savings and investments.",
    image: "/slider-3.jpg",
    buttonText: "Verify Our Security",
    buttonLink: "/regulatory-information" // Links to the Regulatory page
  },
];

export default function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[600px] overflow-hidden text-white shadow-xl">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* --- BACKGROUND IMAGE --- */}
          <div className="absolute inset-0">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0} 
            />
            {/* Dark Overlay for text readability */}
            <div className="absolute inset-0 bg-black/60"></div>
          </div>

          {/* --- TEXT CONTENT --- */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
            <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-md tracking-tight">
                {slide.title}
              </h1>
              <p className="text-lg md:text-2xl mb-10 opacity-90 max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
                {slide.subtitle}
              </p>
              
              {/* DYNAMIC BUTTON */}
              <Link 
                href={slide.buttonLink} 
                className="inline-block bg-[#FFC107] text-[#333333] font-bold py-4 px-10 rounded-full shadow-lg hover:bg-white hover:scale-105 transition-all duration-300 transform"
              >
                {slide.buttonText}
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* --- NAVIGATION DOTS --- */}
      <div className="absolute bottom-10 left-0 right-0 z-20 flex justify-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 shadow-md ${
              index === currentSlide ? "bg-[#FFC107] w-8" : "bg-white/50 hover:bg-white"
            }`}
            aria-label="Go to slide"
          />
        ))}
      </div>
    </section>
  );
}