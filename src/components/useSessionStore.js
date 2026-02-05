import { create } from 'zustand';

// Define the store first
const useSessionStore = create((set, get) => ({
  settings: {
    breathsPerRound: 30,
    breathingSpeed: 2.5,
    recoveryTime: 15,
  },
  status: 'idle', 
  currentRound: 1,
  currentBreath: 0,
  retentionSeconds: 0,
  phase: 'In',

  updateSettings: (newSettings) => set((state) => ({
    settings: { ...state.settings, ...newSettings }
  })),

  startSession: () => set({ status: 'breathing', currentRound: 1, currentBreath: 0, retentionSeconds: 0 }),
  setPhase: (p) => set({ phase: p }),
  nextBreath: () => {
    const { currentBreath, settings } = get();
    if (currentBreath < settings.breathsPerRound) {
      set({ currentBreath: currentBreath + 1 });
    } else {
      set({ status: 'retention', retentionSeconds: 0 });
    }
  },
  incrementRetention: () => set((state) => ({ retentionSeconds: state.retentionSeconds + 1 })),
  startRecovery: () => set({ status: 'recovery' }),
  finishRound: () => set({ status: 'idle', currentBreath: 0 }),
}));

// Then export it
export default useSessionStore;