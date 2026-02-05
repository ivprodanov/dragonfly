import React, { useEffect } from 'react';
import useSessionStore from './useSessionStore';

export const RetentionTimer = () => {
  const { retentionSeconds, incrementRetention, startRecovery } = useSessionStore();

  useEffect(() => {
    const interval = setInterval(() => {
      incrementRetention();
    }, 1000);
    return () => clearInterval(interval);
  }, [incrementRetention]);

  // Format seconds to MM:SS
  const formatTime = (s) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center animate-in fade-in zoom-in duration-700">
      <span className="text-blue-400 text-sm uppercase tracking-widest mb-2">Holding Breath</span>
      <div className="text-8xl font-thin font-mono mb-12 tracking-tighter">
        {formatTime(retentionSeconds)}
      </div>
      <button 
        onClick={startRecovery}
        className="px-12 py-4 bg-white text-black rounded-full font-bold hover:scale-105 transition-transform"
      >
        I NEED TO BREATHE
      </button>
    </div>
  );
};