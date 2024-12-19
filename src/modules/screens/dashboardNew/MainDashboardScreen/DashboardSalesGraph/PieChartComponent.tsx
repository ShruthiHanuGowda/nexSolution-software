import { PieChart as MuiPieChart } from '@mui/x-charts';
import { Cell, Pie, PieChart, Tooltip } from 'recharts';

const PieChartComponent = () => {
  // Data for the Pie Chart
  // const data = [
  //   { name: 'Red', value: 300 },
  //   { name: 'Blue', value: 50 },
  //   { name: 'Yellow', value: 100 },
  //   { name: 'Yellow', value: 100 },
  // ];


  const data = [
    { name: 'Upcoming', value: 50 },
    { name: 'Completed', value: 300 },
    { name: 'Waiting', value: 100 },
    { name: 'Canceled', value: 100 },
  ];

  // Colors for the slices
  const COLORS = ['#400080', '#ff6699', '#FFCE56', "#A0A0A0"];

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      {/* Pie Chart */}
      <div style={{ width: '100%' }}>
        <PieChart width={300} height={300}>
          <Pie
            data={data}
            cx={150}
            cy={150}
            innerRadius={70}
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
          {/* <Legend /> */}
        </PieChart>
      </div>

      {/* Data Values Next to the Pie Chart */}
      <div style={{ width: '50%', paddingLeft: '20px' }}>
        {data.map((entry, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            {/* Small Pie Chart next to the entry name */}
            {/* <Box
              sx={{
                height: '54px',
                width: '54px',
                bottom: '36px',
                position: 'relative',
                right: ' 7px',
              }}
            > */}
            <MuiPieChart
              series={[{
                data: [
                  { value: entry.value },// Remaining part (adjust based on your logic)
                ],
                innerRadius: 10,
                outerRadius: 20,
              }]}
              height={30}
              width={40}
              color={COLORS[index]} // Color of the pie slice and the remaining part
            />
            {/* </Box> */}
            {/* Displaying small MuiPieChart for each entry */}
            <span style={{ fontSize: '16px', fontWeight: 'bold', color: COLORS[index] }}>
              {entry.name}: {/* Use `id` instead of `name` */}
            </span>

            {/* Displaying value */}
            <span style={{ fontSize: '16px', fontWeight: 'bold' }}>
              {entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PieChartComponent;