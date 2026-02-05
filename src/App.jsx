import React, { useState, useEffect } from 'react';
import BreathingOrb from './components/BreathingOrb';
import SettingsPanel from './components/SettingsPanel';
import { Settings as SettingsIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useSessionStore from './components/useSessionStore';
import EnergyField from './components/EnergyField';

const App = () => {
  // Destructure with defaults to prevent "undefined" crashes
  const store = useSessionStore();
  const { status = 'idle', phase, currentBreath, settings, startSession, setPhase, nextBreath } = store;
  
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [seconds, setSeconds] = useState(settings?.breathingSpeed || 2.5);

  const handleStart = () => {
    // ESSENTIAL: Unlocks the AudioContext on user gesture
    if (window.Howler) {
       window.Howler.ctx.resume();
    }
    startSession();
  };

  useEffect(() => {
    let interval;
    if (status === 'breathing') {
      interval = setInterval(() => {
        setSeconds((prev) => {
          if (prev <= 0.1) {
            const nextPhase = phase === 'In' ? 'Out' : 'In';
            setPhase(nextPhase);
            if (nextPhase === 'In') nextBreath();
            return settings.breathingSpeed;
          }
          return prev - 0.1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [status, phase, settings?.breathingSpeed, setPhase, nextBreath]);

  return (
    // Ensure the main container is visible and has a background
    <div className="relative w-full min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center">
      
      {/* 1. LAYER: Background Canvas (Lower z-index) */}
      <div className="fixed inset-0 z-0">
        <EnergyField />
      </div>

      {/* 2. LAYER: Main Content (Higher z-index) */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-4 text-center">
        
        {/* Settings Toggle */}
        <button 
          onClick={() => setIsSettingsOpen(true)}
          className="absolute top-8 right-8 p-3 bg-white/10 rounded-full hover:bg-white/20 transition-all z-50"
        >
          <SettingsIcon size={24} />
        </button>

        <AnimatePresence mode="wait">
          {status === 'idle' ? (
            <motion.div 
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center"
            >
              <h1 className="text-6xl font-extralight tracking-widest mb-12">PRANA</h1>
              <button 
                onClick={handleStart}
                className="px-12 py-5 bg-blue-600 rounded-full font-bold text-lg shadow-2xl hover:bg-blue-500 transition-all active:scale-95"
              >
                START SESSION
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="active"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center w-full space-y-12"
            >
              {/* TIMER DISPLAY */}
              <div className="space-y-2">
                <div className="text-7xl font-mono font-thin text-blue-400">
                  {seconds.toFixed(1)}s
                </div>
                <div className="text-sm tracking-[0.5em] opacity-50 uppercase">
                  {phase}hale
                </div>
              </div>

              {/* CENTER ORB */}
              <div className="py-8">
                <BreathingOrb />
              </div>

              {/* PROGRESS */}
              <div className="space-y-1">
                <div className="text-xs uppercase tracking-[0.3em] text-white/30">Progress</div>
                <div className="text-4xl font-light">
                  {currentBreath} <span className="opacity-20 text-2xl">/ {settings.breathsPerRound}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. LAYER: Settings Panel (Highest z-index) */}
      <SettingsPanel isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </div>
  );
};

export default App;