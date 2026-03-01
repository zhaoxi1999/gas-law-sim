import React from 'react';

interface FormulaDisplayProps {
  volume: number;
  temperature: number;
  moles: number;
  pressure: number;
}

export const FormulaDisplay: React.FC<FormulaDisplayProps> = ({
  volume,
  temperature,
  moles,
  pressure,
}) => {
  const R = 0.08206; // L atm / (mol K)

  return (
    <div className="bg-slate-800 text-white p-6 rounded-2xl shadow-lg font-mono">
      <h2 className="text-xl font-bold mb-4 text-slate-200 border-b border-slate-700 pb-2">
        理想气体定律
      </h2>
      
      <div className="flex justify-center items-center text-3xl mb-6 tracking-wider">
        <span className="text-purple-400">P</span>
        <span className="text-blue-400">V</span>
        <span className="mx-4">=</span>
        <span className="text-emerald-400">n</span>
        <span className="text-slate-400">R</span>
        <span className="text-orange-400">T</span>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm bg-slate-900/50 p-4 rounded-xl">
        <div className="flex justify-between">
          <span className="text-slate-400">P (压力):</span>
          <span className="text-purple-400 font-bold">{pressure.toFixed(2)} atm</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">V (体积):</span>
          <span className="text-blue-400 font-bold">{volume.toFixed(1)} L</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">n (物质的量):</span>
          <span className="text-emerald-400 font-bold">{moles.toFixed(2)} mol</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">R (常数):</span>
          <span className="text-slate-300 font-bold">{R}</span>
        </div>
        <div className="flex justify-between col-span-2 border-t border-slate-700 pt-2 mt-2">
          <span className="text-slate-400">T (温度):</span>
          <span className="text-orange-400 font-bold">{temperature.toFixed(0)} K</span>
        </div>
      </div>

      <div className="mt-6 text-center text-sm text-slate-400 bg-slate-900/30 p-3 rounded-lg border border-slate-700">
        <span className="text-purple-400">{pressure.toFixed(2)}</span> × <span className="text-blue-400">{volume.toFixed(1)}</span> = <span className="text-emerald-400">{moles.toFixed(2)}</span> × {R} × <span className="text-orange-400">{temperature.toFixed(0)}</span>
      </div>
    </div>
  );
};
