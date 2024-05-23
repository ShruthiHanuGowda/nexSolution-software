export type Status = 'inService' | 'cancel' | 'completed' | 'inProcess';

export interface DateRange {
  start: string | null;
  end: string | null;
}

export interface PriceRange {
  start: number;
  end: number;
}

export interface customerAppointmentHistoryFilter {
  employee: string | null;
  status: Status;
  query: string | null;
  date: DateRange;
  price: PriceRange;
  page: number;
  itemCount: number;
}
export interface customerProductHistoryFilter {
  query: string | null;
  date: DateRange;
  price: PriceRange;
  page: number;
  itemCount: number;
}

export const initialCustomerAppointmentHistoryFilter: customerAppointmentHistoryFilter =
  {
    employee: null,
    // status: 'completed',
    date: {
      start: null,
      end: null,
    },
    price: {
      start: 0,
      end: 0,
    },
    query: '',
    page: 1,
    itemCount: 100,
  };

export const initialCustomerProductHistoryFilter: customerProductHistoryFilter =
  {
    date: {
      start: null,
      end: null,
    },
    price: {
      start: 0,
      end: 0,
    },
    query: '',
    page: 1,
    itemCount: 100,
  };

export interface Balance {
  amount: number | null;
  method: 'creditCard' | 'cash' | 'cheque';
  type: 'payable' | 'receiveable';
}

export interface TimeLine {
  date: string | null;
  duration: number | null;
  category: string | null;
  employee: string | null;
  note: string | null;
}

export const initialTimeLine: TimeLine = {
  date: null,
  duration: 0,
  category: null,
  employee: null,
  note: null,
};
