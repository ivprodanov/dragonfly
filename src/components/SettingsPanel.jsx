import React from 'react';
import { Settings, X } from 'lucide-react';
import useSessionStore from './useSessionStore';

 const SettingsPanel = ({ isOpen, onClose }) => {
  const { settings, updateSettings } = useSessionStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-sm h-full bg-slate-900 p-8 shadow-2xl border-l border-white/10">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl font-light">Session Settings</h2>
          <button onClick={onClose}><X /></button>
        </div>

        <div className="space-y-8">
          <div>
            <label className="block text-slate-400 text-sm mb-2">Breaths Per Round</label>
            <input 
              type="range" min="10" max="60" step="5"
              value={settings.breathsPerRound}
              onChange={(e) => updateSettings({ breathsPerRound: parseInt(e.target.value) })}
              className="w-full accent-blue-500"
            />
            <div className="text-right text-xl">{settings.breathsPerRound}</div>
          </div>

          <div>
            <label className="block text-slate-400 text-sm mb-2">Breathing Speed (Seconds)</label>
            <input 
              type="range" min="1" max="5" step="0.5"
              value={settings.breathingSpeed}
              onChange={(e) => updateSettings({ breathingSpeed: parseFloat(e.target.value) })}
              className="w-full accent-blue-500"
            />
            <div className="text-right text-xl">{settings.breathingSpeed}s</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel