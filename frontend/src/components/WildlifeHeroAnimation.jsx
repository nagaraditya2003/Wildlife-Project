import React from "react";
import "../App.css";

function WildlifeHeroAnimation() {
  return (
    <div className="wildlife-hero-animation">

      {/* Radar circle */}
      <div className="radar"></div>

      {/* Wildlife silhouettes */}
      <div className="animals">

        <span className="animal elephant">🐘</span>
        <span className="animal lion">🦁</span>
        <span className="animal giraffe">🦒</span>
        <span className="animal monkey">🐒</span>

      </div>

      {/* Birds */}
      <span className="bird bird1">🦅</span>
      <span className="bird bird2">🦅</span>

      {/* Particles */}
      <div className="particle p1"></div>
      <div className="particle p2"></div>
      <div className="particle p3"></div>

    </div>
  );
}

export default WildlifeHeroAnimation;