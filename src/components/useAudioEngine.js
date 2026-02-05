import { useEffect, useRef } from 'react';
import { Howl, Howler } from 'howler';
import useSessionStore from './useSessionStore';

export const useAudioEngine = () => {
  const { status, phase } = useSessionStore();
  const ambientRef = useRef(null);

  useEffect(() => {
    // 1. Setup Ambient Drone (Ethereal Pad)
    ambientRef.current = new Howl({
      src: ['../audio/ambient.mp3'], // Placeholder
      loop: true,
      volume: 0,
    });

    return () => ambientRef.current?.unload();
  }, []);

  // 2. Handle Phase Sounds (In/Out)
  useEffect(() => {
    if (status === 'breathing') {
      const cue = new Howl({
        src: [phase === 'In' 
          ? 'https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3' 
          : 'https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3'
        ],
        volume: 0.15,
      });
      cue.play();
    }
  }, [phase, status]);

  // 3. Handle Status Changes (Start/Stop/Bell)
  useEffect(() => {
    if (status === 'breathing') {
      ambientRef.current?.play();
      ambientRef.current?.fade(0, 0.2, 2000);
    } 

    if (status === 'retention') {
      // Transition Bell
      const bell = new Howl({
        src: ['https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3'], 
        volume: 0.5
      });
      bell.play();
      ambientRef.current?.fade(0.2, 0.4, 3000); // Deepen drone during hold
    }

    if (status === 'idle') {
      ambientRef.current?.stop();
    }
  }, [status]);
};