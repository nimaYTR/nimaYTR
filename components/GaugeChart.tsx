
import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface GaugeChartProps {
  value: number;
  isFake: boolean;
}

const GaugeChart: React.FC<GaugeChartProps> = ({ value, isFake }) => {
  const data = [{ name: 'confidence', value }];
  const color = isFake ? '#F87171' : '#4ADE80'; // red-400 or green-400

  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadialBarChart
        innerRadius="70%"
        outerRadius="90%"
        data={data}
        startAngle={180}
        endAngle={0}
        barSize={30}
      >
        <PolarAngleAxis
          type="number"
          domain={[0, 100]}
          angleAxisId={0}
          tick={false}
        />
        <RadialBar
          background
          dataKey="value"
          angleAxisId={0}
          fill={color}
          cornerRadius={15}
        />
        <text
          x="50%"
          y="55%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-4xl font-bold fill-current"
          style={{ fill: color }}
        >
          {`${value}%`}
        </text>
        <text
          x="50%"
          y="75%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-lg font-medium fill-gray-400"
        >
          اطمینان
        </text>
      </RadialBarChart>
    </ResponsiveContainer>
  );
};

export default GaugeChart;
