import { useState } from 'react';
import { PieChart } from '@mui/x-charts/PieChart';

import './PieChart.css';

const data2 = [
  { label: 'A1', value: 100 },
  { label: 'A2', value: 300 },
  { label: 'A3', value: 230 },
  { label: 'A4', value: 110 },
  { label: 'A5', value: 90 },
  { label: 'A6', value: 30 },
];
const series = [
  {
    innerRadius: 100,
    outerRadius: 120,
    id: 'series-2',
    data: data2,
  },
];

export default function CustomePieChart() {
  const [itemData, setItemData] = useState();

  return (
    <PieChart
      series={series}
      slotProps={{
        legend: { hidden: true },
      }}
      height={150}
      width={150}
      onItemClick={(event, d) => setItemData(d)}
      className='custom-pie-chart-width'
    />
  );
}
