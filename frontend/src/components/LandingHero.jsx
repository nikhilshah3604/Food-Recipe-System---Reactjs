// src/components/LandingHero.jsx
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

const LandingHero = () => {
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const buttonWrapperRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 1 },
      });

      tl.from(titleRef.current, { y: 60, opacity: 0 })
        .from(textRef.current, { y: 40, opacity: 0 }, "-=0.6")
        .from(buttonWrapperRef.current, { y: 20, opacity: 0 }, "-=0.6");
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/foodbg.jpeg')`,
          filter: "blur(2px)",
        }}>
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-4">
        <h1
          ref={titleRef}
          className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight drop-shadow-2xl">
          Discover Your Next{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400">
            Favorite Recipe
          </span>
        </h1>
        <p
          ref={textRef}
          className="text-lg sm:text-xl md:text-2xl mb-8 opacity-90 drop-shadow-lg max-w-3xl mx-auto">
          From quick weeknight dinners to impressive weekend feasts, find
          recipes that inspire your culinary journey.
        </p>
        <div
          ref={buttonWrapperRef}
          className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/allrecipe"
            className="px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all text-lg">
            View All Recipes
          </Link>
          <Link
            to="/categories"
            className="px-8 py-4 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white border-2 border-white rounded-xl font-bold shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all text-lg">
            Browse Categories
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
};

export default LandingHero;
