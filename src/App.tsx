import React, { useState, useEffect } from 'react';
import { GasContainer } from './components/GasContainer';
import { Controls } from './components/Controls';
import { FormulaDisplay } from './components/FormulaDisplay';
import { PVChart } from './components/PVChart';
import { Quiz } from './components/Quiz';
import { FlaskConical } from 'lucide-react';

export default function App() {
  const [volume, setVolume] = useState<number>(50); // L
  const [temperature, setTemperature] = useState<number>(300); // K
  const [moles, setMoles] = useState<number>(1.0); // mol
  const [pressure, setPressure] = useState<number>(0); // atm

  const R = 0.08206; // L atm / (mol K)

  useEffect(() => {
    // P = nRT / V
    const p = (moles * R * temperature) / volume;
    setPressure(p);
  }, [volume, temperature, moles]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="flex items-center gap-3 mb-8">
          <div className="bg-blue-600 p-3 rounded-xl text-white shadow-md">
            <FlaskConical size={28} />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
              理想气体定律模拟器
            </h1>
            <p className="text-slate-500 text-sm md:text-base">
              探索压力、体积、温度和物质的量之间的关系
            </p>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Visualization & Formula */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-semibold text-slate-800 mb-4 text-center">
                气体容器
              </h3>
              <GasContainer
                volume={volume}
                temperature={temperature}
                moles={moles}
              />
            </div>
            <FormulaDisplay
              volume={volume}
              temperature={temperature}
              moles={moles}
              pressure={pressure}
            />
          </div>

          {/* Right Column: Controls & Chart */}
          <div className="lg:col-span-7 space-y-6">
            <Controls
              volume={volume}
              setVolume={setVolume}
              temperature={temperature}
              setTemperature={setTemperature}
              moles={moles}
              setMoles={setMoles}
            />
            <PVChart
              volume={volume}
              temperature={temperature}
              moles={moles}
              pressure={pressure}
            />
          </div>
        </div>

        {/* Quiz Section */}
        <Quiz />
      </div>
    </div>
  );
}
