import { Cell, Pie, PieChart, Tooltip } from 'recharts';

const DoughnutChartComponent = () => {
  // Data for the Pie Chart
  const data = [
    { name: 'Upcoming', value: 50, color: '#5546A0' },
    { name: 'Completed', value: 300, color: '#EB5F8C' },
    { name: 'Waiting', value: 100, color: '#FFC05B' },
    { name: 'Canceled', value: 100, color: '#E0E0E0' },
  ];

  // Function to lighten the color
  const lightenColor = (color, factor = 0.3) => {
    let hex = color.replace('#', '');
    let r = parseInt(hex.substring(0, 2), 16);
    let g = parseInt(hex.substring(2, 4), 16);
    let b = parseInt(hex.substring(4, 6), 16);

    r = Math.min(255, Math.floor(r + (255 - r) * factor));
    g = Math.min(255, Math.floor(g + (255 - g) * factor));
    b = Math.min(255, Math.floor(b + (255 - b) * factor));

    // Convert back to hex and ensure each value is two digits
    let newColor = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    return newColor;
  };


  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'row' }}>
      {/* Main Pie Chart */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <PieChart width={180} height={180}>
          <Pie
            data={data}
            cx={70}
            cy={70}
            innerRadius={50}
            outerRadius={70}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

      {/* Data Values Next to the Pie Chart */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '25px' }}>
        {data.map((entry, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '10px',
              flexDirection: 'row',
              borderRadius: '10%',
              backgroundColor: lightenColor(entry.color, 0.8)
            }}
          >
            <div style={{ border: `5px solid ${entry.color}`, borderRadius: "100px", height: "20px", width: "20px", marginLeft: "10px" }}></div>
            {/* Displaying Labels */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: "10px" }}>
              <span style={{ fontFamily: "'Inter', 'Quicksand'", fontSize: '13px', fontWeight: "600" }}>
                {entry.name}
              </span>

              {/* Displaying value */}
              <span style={{ fontFamily: "'Inter', 'Quicksand'", fontSize: '14px', fontWeight: "600" }}>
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
