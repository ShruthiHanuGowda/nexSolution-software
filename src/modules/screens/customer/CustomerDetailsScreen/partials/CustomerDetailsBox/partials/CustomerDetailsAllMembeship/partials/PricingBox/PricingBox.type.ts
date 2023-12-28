import { ReactNode } from 'react';

export type PricingBoxProps = {
  title: string;
  period: string;
  servicesInGroup: string;
  color: 'bronze' | 'silver' | 'gold';
  options: Array<string>;
  off: ReactNode;
  points: number;
};
