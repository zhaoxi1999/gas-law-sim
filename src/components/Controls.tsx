import React from 'react';

interface ControlsProps {
  volume: number;
  setVolume: (v: number) => void;
  temperature: number;
  setTemperature: (t: number) => void;
  moles: number;
  setMoles: (n: number) => void;
}

export const Controls: React.FC<ControlsProps> = ({
  volume,
  setVolume,
  temperature,
  setTemperature,
  moles,
  setMoles,
}) => {
  return (
    <div className="space-y-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">调节参数</h3>
      
      {/* Volume Control */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label htmlFor="volume" className="text-sm font-medium text-slate-700">
            体积 V (L)
          </label>
          <span className="text-sm font-mono text-blue-600 bg-blue-50 px-2 py-1 rounded">
            {volume.toFixed(1)}
          </span>
        </div>
        <input
          id="volume"
          type="range"
          min="10"
          max="100"
          step="1"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="flex justify-between text-xs text-slate-400">
          <span>10 L</span>
          <span>100 L</span>
        </div>
      </div>

      {/* Temperature Control */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label htmlFor="temperature" className="text-sm font-medium text-slate-700">
            温度 T (K)
          </label>
          <span className="text-sm font-mono text-orange-600 bg-orange-50 px-2 py-1 rounded">
            {temperature.toFixed(0)}
          </span>
        </div>
        <input
          id="temperature"
          type="range"
          min="100"
          max="1000"
          step="10"
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
        />
        <div className="flex justify-between text-xs text-slate-400">
          <span>100 K</span>
          <span>1000 K</span>
        </div>
      </div>

      {/* Moles Control */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label htmlFor="moles" className="text-sm font-medium text-slate-700">
            物质的量 n (mol)
          </label>
          <span className="text-sm font-mono text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
            {moles.toFixed(2)}
          </span>
        </div>
        <input
          id="moles"
          type="range"
          min="0.1"
          max="5"
          step="0.1"
          value={moles}
          onChange={(e) => setMoles(parseFloat(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
        />
        <div className="flex justify-between text-xs text-slate-400">
          <span>0.1 mol</span>
          <span>5.0 mol</span>
        </div>
      </div>
    </div>
  );
};
