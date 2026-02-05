import React, { useEffect } from 'react';
import useSessionStore from './useSessionStore';
import { motion } from 'framer-motion';

const SessionManager = () => {
  const { status, currentBreath, startRecovery, finishRound, nextBreath } = useSessionStore();

  // Handle the Breathing Rhythm
  useEffect(() => {
    let interval;
    if (status === 'breathing') {
      interval = setInterval(() => {
        nextBreath();
        // Trigger "In/Out" sound effects here
      }, 2500); // Adjust rhythm speed
    }
    return () => clearInterval(interval);
  }, [status, nextBreath]);

  return (
    <div className="text-center p-8">
      {status === 'breathing' && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Breathing Phase</h2>
          <div className="text-6xl font-mono">{currentBreath}</div>
          {/* Visual Orb Component goes here */}
        </div>
      )}

      {status === 'retention' && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          <h2 className="text-3xl text-blue-300">Retention</h2>
          <p className="text-slate-400">Hold your breath. Relax into the stillness.</p>
          <button 
            onClick={startRecovery}
            className="bg-white text-black px-10 py-4 rounded-full font-bold"
          >
            I NEED TO BREATHE
          </button>
        </motion.div>
      )}

      {status === 'recovery' && (
        <div className="space-y-4">
          <h2 className="text-3xl text-green-400">Recovery Breath</h2>
          <p>Breathe in deep and hold for 15 seconds...</p>
          {/* We'd add a 15s countdown timer here */}
          <button onClick={finishRound} className="text-sm opacity-50">Skip</button>
        </div>
      )}
    </div>
  );
};