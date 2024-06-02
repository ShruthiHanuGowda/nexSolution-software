export interface IEnableCancellation {
  late: boolean;
  noShow: boolean;
  normal: boolean;
}

export interface IVisibleHour {
  isOpen: boolean;
  weekDay: number;
  startAt: string;
  endAt: string;
}

export interface IDisplayPreferencesRes {
  startOfWeek: string;
  enableCancellations: IEnableCancellation;
  specialHours: any[];
  visibleHours: IVisibleHour[];
}

export interface IStartWeek {
  startOfWeek: string;
}

export interface IVisibilityCanceledAppointments {
  normal: boolean;
  late: boolean;
  noShow: boolean;
}

export interface ISpecialHours {
  id?: string;
  isOpen: boolean;
  date: string;
  startAt: string;
  endAt: string;
}

export interface IBufferTime {
  isActive: boolean;
  showOnCalendar: boolean;
}

export interface ISchedulingOptions {
  bufferTime: IBufferTime;
  calendarTimeSize: number;
  processingAndFinishingTime: boolean;
}

export interface ICancellations {
  policy: {
    emailAndOnline: string;
    textMessage: string;
  };
  selfCancellationDuration: number;
  lateCancellationDuration: number;
}

export interface INotWorking {
  branches: string[];
  employees: string[];
  startDate: string;
  endDate: string;
}
