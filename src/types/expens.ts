import moment from 'moment';

export type TExpense = {
  id: string;
  employee: TEmployee;
  vat: TVat;
  name: string;
  type: string;
  paymentMethod: string;
  amount?: number;
  date: string;
  vatPrice?: number;
  total?: number;
  currencyType?: string;
};

// TODO: Merge TExpensesInList and TExpense

export type TExpensesInList = {
  id: string;
  vat: number;
  name: string;
  type: string;
  paymentMethod: string;
  amount: number;
  date: string;
  total: number;
  currencyType: string;
};

export type TExpenseUpload = Omit<TExpense, 'employee' | 'vat' | 'id'> & {
  employee: string;
  vat: string;
};

export const DEFAULT_EXPENSE_UPLOAD: TExpenseUpload = {
  employee: '',
  vat: '',
  name: '',
  type: '',
  paymentMethod: '',
  amount: undefined,
  date: moment().format('YYYY-MM-DD'),
};

type TEmployee = {
  id: string;
  name: string;
};

type TVat = {
  id: string;
  amount: number;
};
