import React from "react";

export default function DeveloperAnimation() {
  return (
    <div className="developer-scene personal-portrait">
      <div className="particle-face-stage">
        <img
          className="portrait-image"
          src={`${process.env.PUBLIC_URL}/raushan-halftone.png`}
          width="1122"
          height="1402"
          alt="Raushan Kumar in a monochrome halftone portrait with a dotted texture."
        />
      </div>
    </div>
  );
}
