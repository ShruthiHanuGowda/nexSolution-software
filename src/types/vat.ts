import { TVatType } from './business';

export type TVat = {
  id: string;
  amount: number;
  type: TVatType;
};
