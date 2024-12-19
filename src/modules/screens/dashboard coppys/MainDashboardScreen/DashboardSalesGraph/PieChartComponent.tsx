import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const PieChartComponent = () => {
  // Data for the Pie Chart
  const data = [
    { name: 'Red', value: 300 },
    { name: 'Blue', value: 50 },
    { name: 'Yellow', value: 100 },
  ];

  // Colors for the slices
  const COLORS = ['#FF6384', '#36A2EB', '#FFCE56'];

  return (
    <div style={{ width: '300px', height: '300px', margin: 'auto' }}>
      <PieChart width={300} height={300}>
        <Pie
          data={data}
          cx={150}
          cy={150}
          innerRadius={70} // For donut chart effect, set innerRadius
          outerRadius={100}
          fill="#8884d8"
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default PieChartComponent;