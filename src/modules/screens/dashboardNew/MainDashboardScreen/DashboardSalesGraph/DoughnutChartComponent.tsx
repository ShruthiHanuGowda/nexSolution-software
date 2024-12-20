import { PieChart as MuiPieChart } from '@mui/x-charts';
import { Cell, Pie, PieChart, Tooltip } from 'recharts';

const DoughnutChartComponent = () => {
  // Data for the Pie Chart
  const data = [
    { name: 'Upcoming', value: 50 },
    { name: 'Completed', value: 300 },
    { name: 'Waiting', value: 100 },
    { name: 'Canceled', value: 100 },
  ];

  // Colors for the slices
  const COLORS = ['#400080', '#ff6699', '#FFCE56', "#A0A0A0"];

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'row' }}>
      {/* Main Pie Chart */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <PieChart width={180} height={180}>
          <Pie
            data={data}
            cx={70}
            cy={70}
            innerRadius={40}
            outerRadius={70}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

      {/* Data Values Next to the Pie Chart */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        {data.map((entry, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '10px',
              justifyContent: 'flex-start', // Ensure the mini pie charts and labels are aligned
            }}
          >
            {/* Mini Pie Chart for each entry */}
            <MuiPieChart
              series={[
                {
                  data: [{ value: entry.value }],
                  innerRadius: 8,
                  outerRadius: 12,
                },
              ]}
              height={30}
              width={40}
              color={COLORS[index]} // Color of the pie slice
              style={{ marginRight: '10px' }} // Add margin to separate from the text
            />

            {/* Displaying Labels */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '16px', fontWeight: 'bold', color: COLORS[index] }}>
                {entry.name}
              </span>

              {/* Displaying value */}
              <span style={{ fontSize: '16px', fontWeight: 'bold' }}>
                {entry.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoughnutChartComponent;
