// src/components/MarqueeText.jsx
import React from "react";
import "./MarqueeText.css";

const MarqueeText = () => {
  const text = "Delicious ✦ Tasty ✦ Yummy ✦ Fresh ✦ Healthy ✦ Flavorful ✦";

  return (
    <div className="marquee-container">
      <div className="marquee">
        <span>{text}</span>
        <span>{text}</span>
        <span>{text}</span>
      </div>
    </div>
  );
};

export default MarqueeText;