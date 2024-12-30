import { Cell, Pie, PieChart, Tooltip } from 'recharts';

interface SaleInfoData {
    servicesTotal: number;
    productsTotal: number;
    salesTotal: number;
}

const PieChartComponent = () => {
    // const { showDashboardSale, setshowDashboardSale }: any = useContext(AppContext);
    // const { data, isLoading, refetch } = useGetNewSaleInfo();
    // console.log("dataSale", data)
    // setshowDashboardSale({ currencyType: "AED", salesAmount: (data as SaleInfoData)?.salesTotal })
    // Data for the Pie Chart
    // const newSaleData = [
    //     { name: 'Services', value: (data as SaleInfoData)?.servicesTotal, color: "#5546A0" },
    //     { name: 'Products', value: (data as SaleInfoData)?.productsTotal, color: "#FFC05B" },
    // ];

    const newSaleData = [
        { name: 'Services', value: 50, color: "#5546A0" },
        { name: 'Products', value: 100, color: "#FFC05B" },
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
                        data={newSaleData}
                        cx={70}
                        cy={70}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {newSaleData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip />
                </PieChart>
            </div>

            {/* Data Values and Small Pie Charts Next to the Main Chart */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {newSaleData.map((entry, index) => (
                    <div key={index} style={{ display: 'flex', borderRadius: '10%', alignItems: 'center', marginBottom: '10px', backgroundColor: lightenColor(entry.color, 0.8) }}>
                        {/* Small Pie Chart next to the entry name */}
                        <div style={{ border: `5px solid ${entry.color}`, borderRadius: "100px", height: "20px", width: "20px", marginLeft: "10px" }}></div>
                        {/* <MuiPieChart
                            series={[{
                                data: [
                                    { value: entry.value }, // Only one slice for each entry
                                ],
                                innerRadius: 8,
                                outerRadius: 12,
                                // color: entry.color, // Apply color here
                            }]}
                            height={22}
                            width={40}
                            colors={[entry.color]}
                        /> */}

                        {/* Displaying the name and value of each entry */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', padding: "10px" }}>
                            <span style={{ fontFamily: "'Inter', 'Quicksand'", fontSize: '13px', fontWeight: "600" }}>
                                {entry.name}
                            </span>

                            {/* Displaying the value */}
                            <span style={{ fontFamily: "'Inter', 'Quicksand'", fontSize: '14px', fontWeight: "600" }}>
                                AED {entry.value}.00
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PieChartComponent;
