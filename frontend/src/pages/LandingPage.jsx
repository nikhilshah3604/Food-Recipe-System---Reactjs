
import React from "react";
import LandingHero from "../components/LandingHero";
import Home from "./Home";
import MarqueeText from "../components/MarqueeText";

const LandingPage = () => {
  return (
    <div className="bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <LandingHero />
      <MarqueeText />
      <Home />
    </div>
  );
};

export default LandingPage;