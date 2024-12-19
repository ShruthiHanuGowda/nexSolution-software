export type DashboardClientInfoCardProps = {
  title: string;
  subText: string;
  statistics: [number, number];
  chartData: Array<{
    value: number;
    label: string;
    color?: string;
  }>;
  subTextFontSize: string;
  subTextColor: string
}