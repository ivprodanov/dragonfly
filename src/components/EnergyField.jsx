import React, { useRef, useEffect } from 'react';
import useSessionStore from './useSessionStore';

const EnergyField = () => {
  const canvasRef = useRef(null);
  // Using a selector for better performance and to avoid crashes if store is undefined
  const status = useSessionStore((state) => state.status);
  const currentBreath = useSessionStore((state) => state.currentBreath);
  const settings = useSessionStore((state) => state.settings);
  
  const intensity = status === 'breathing' 
    ? currentBreath / (settings?.breathsPerRound || 30) 
    : 0.1;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    // Small particle set for testing
    const particles = Array.from({ length: 30 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2
    }));

    const render = () => {
      ctx.fillStyle = '#020617'; // Match slate-950
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.x += p.vx * (1 + intensity * 10);
        p.y += p.vy * (1 + intensity * 10);

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96, 165, 250, ${0.1 + intensity * 0.5})`;
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [intensity]);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-full h-full block bg-[#020617]"
      style={{ zIndex: -1 }}
    />
  );
};

export default EnergyField;