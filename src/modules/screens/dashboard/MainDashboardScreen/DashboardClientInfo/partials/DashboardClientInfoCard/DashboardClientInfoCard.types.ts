export type DashboardClientInfoCardProps = {
  title: string;
  statistics: [number, number];
  chartData: Array<{
    value: number;
    label: string;
    color?: string;
  }>;
};
