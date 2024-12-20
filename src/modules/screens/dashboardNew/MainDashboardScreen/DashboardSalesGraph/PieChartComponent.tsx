import { PieChart as MuiPieChart } from '@mui/x-charts';
import { Cell, Pie, PieChart, Tooltip } from 'recharts';

const PieChartComponent = () => {
    // Data for the Pie Chart
    const data = [
        { name: 'Services', value: 50 },
        { name: 'Products', value: 300 },
    ];

    // Colors for the slices
    const COLORS = ['#400080', '#FFCE56'];

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'row' }}>
            {/* Pie Chart */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <PieChart width={180} height={180}>
                    <Pie
                        data={data}
                        cx={70}
                        cy={70}
                        fill="#8884d8"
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
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {data.map((entry, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                        {/* Small Pie Chart next to the entry name */}
                        <MuiPieChart
                            series={[{
                                data: [
                                    { value: entry.value },// Remaining part (adjust based on your logic)
                                ],
                                innerRadius: 8,
                                outerRadius: 12,
                            }]}
                            height={30}
                            width={40}
                            color={COLORS[index]} // Color of the pie slice and the remaining part
                        // style={{
                        //     paddingLeft: '30px', // Padding to the left for the mini pie chart
                        //     marginLeft: '30px',  // Margin to prevent clipping
                        // }}
                        />
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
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

export default PieChartComponent;
