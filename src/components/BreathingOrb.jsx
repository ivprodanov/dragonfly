import React from 'react';
import { motion } from 'framer-motion';
import useSessionStore from './useSessionStore';

const BreathingOrb = () => {
  // HOOKS MUST BE INSIDE THE COMPONENT BODY
  const phase = useSessionStore((state) => state.phase);
  const settings = useSessionStore((state) => state.settings);

  return (
    <div className="relative flex items-center justify-center">
      {/* Note: Move the SVG Filter to your index.html or a global Layout component 
         to avoid re-rendering it inside the motion logic.
      */}
      <svg className="absolute h-0 w-0">
        <defs>
          <filter id="gooey">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix 
              in="blur" 
              mode="matrix" 
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" 
              result="goo" 
            />
          </filter>
        </defs>
      </svg>

      <div style={{ filter: 'url(#gooey)' }} className="relative flex items-center justify-center">
        {/* Main Pulsing Body */}
        <motion.div
          animate={{
            scale: phase === 'In' ? 1.5 : 1,
          }}
          transition={{ 
            duration: settings?.breathingSpeed || 2, 
            ease: "easeInOut" 
          }}
          className="w-48 h-48 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-full shadow-xl"
        />
        
        {/* Floating "Energy" Particle */}
        <motion.div
          animate={{
            y: phase === 'In' ? -60 : 60,
            opacity: phase === 'In' ? 0.7 : 0.2,
          }}
          transition={{ 
            duration: settings?.breathingSpeed || 2, 
            ease: "easeInOut" 
          }}
          className="absolute w-16 h-16 bg-blue-300/40 rounded-full"
        />
      </div>
    </div>
  );
};

export default BreathingOrb;