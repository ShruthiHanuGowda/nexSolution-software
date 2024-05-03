import { TEmployee } from './Employee/common';

export type TTimeClockInDetails = {
  id: string;
  name: string;
  haveCheckIn: boolean;
  pin: string;
};

export type TTimeClock = {
  id: string;
  branch: {
    id: string;
    name: string;
  };
  employee: {
    id: string;
    name: string;
  };
  date: string;
  clockIn: string;
  clockOut: string;
  note: string;
  paidHours: string;
};

export type TTimeClockTableFilters = {
  employee?: TEmployee;
  startDate?: string;
  endDate?: string;
  query?: string;
  itemCount?: string;
  timePeriod:
    | 'All time'
    | 'Today'
    | 'Yesterday'
    | 'This week'
    | 'Last week'
    | 'Custom time period';
};

export const TIME_CLOCK_FILTERS_DEFAULT: TTimeClockTableFilters = {
  employee: undefined,
  startDate: undefined,
  endDate: undefined,
  query: undefined,
  itemCount: undefined,
  timePeriod: 'All time',
};
