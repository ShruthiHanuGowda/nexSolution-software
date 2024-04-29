import moment from 'moment';

export type TTodo = {
  id: string;
  date: string;
  name: string;
  status: 'done' | 'tomorrow' | 'upcoming';
  description?: string;
};

export const DEFAULT_TODO: TTodo = {
  id: '',
  date: moment(new Date()).format('YYYY-MM-DD'),
  name: '',
  status: 'upcoming',
};
