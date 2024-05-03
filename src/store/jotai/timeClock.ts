import { atom } from 'jotai';
import { TTimeClockInDetails } from 'types/TTimeClock';

export const timeClockCheckInDetailsAtom = atom<
  TTimeClockInDetails | undefined
>(undefined);
