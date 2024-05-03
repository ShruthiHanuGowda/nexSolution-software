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
