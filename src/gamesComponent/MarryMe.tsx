import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import bootstrap from "bootstrap";

function MarryMe() {
    const [textLabel, setText] = useState("వినబడుతుందా?!");
  const yesIWill = () => {
    setText("Coffee ki podham...! :)");
    triggerConfetti();
  };

  const noIWont = () => {
    setText("Sare, malli try chestha!");
    startConfettiRain()
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 1000,
      startVelocity: 30,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

    const startConfettiRain = () => {
      const duration = 5000; // Run for 5 seconds
      const end = Date.now() + duration;
  
      (function frame() {
        confetti({
          particleCount: 3, // Fewer particles for a rain effect
          angle: 90, // Falling straight down
          spread: 180,
          origin: { x: Math.random(), y: 0 }, // Random X, start from top
        });
  
        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      })();
    };

  return (
    <div className="vh-100 d-flex flex-column justify-content-center align-items-center">
      <h1>{textLabel}</h1>
      
      <div className="d-flex justify-content-center align-items-center mt-4">
        <button className="btn btn-primary mx-3" onClick={yesIWill}>
          Yes
        </button>
        <button className="btn btn-secondary mx-3" onClick={noIWont}>
          No
        </button>
      </div>
    </div>
  );
  
}

export default MarryMe;
