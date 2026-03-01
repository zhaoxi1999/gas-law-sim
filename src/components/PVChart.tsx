import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from 'recharts';

interface PVChartProps {
  volume: number;
  temperature: number;
  moles: number;
  pressure: number;
}

export const PVChart: React.FC<PVChartProps> = ({
  volume,
  temperature,
  moles,
  pressure,
}) => {
  const R = 0.08206;

  // Generate data points for the P-V curve at current n and T
  const data = useMemo(() => {
    const points = [];
    for (let v = 10; v <= 100; v += 5) {
      points.push({
        v,
        p: (moles * R * temperature) / v,
      });
    }
    return points;
  }, [moles, temperature]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-80">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">P-V 关系曲线 (等温线)</h3>
      <div className="w-full h-full pb-8">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="v"
              type="number"
              domain={[0, 100]}
              label={{ value: '体积 V (L)', position: 'insideBottomRight', offset: -10 }}
              stroke="#64748b"
            />
            <YAxis
              dataKey="p"
              type="number"
              domain={[0, 'auto']}
              label={{ value: '压力 P (atm)', angle: -90, position: 'insideLeft' }}
              stroke="#64748b"
            />
            <Tooltip
              formatter={(value: number) => value.toFixed(2)}
              labelFormatter={(label) => `V: ${label} L`}
            />
            <Line
              type="monotone"
              dataKey="p"
              stroke="#8b5cf6"
              strokeWidth={3}
              dot={false}
              isAnimationActive={false}
            />
            <ReferenceDot
              x={volume}
              y={pressure}
              r={6}
              fill="#ef4444"
              stroke="#fff"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
