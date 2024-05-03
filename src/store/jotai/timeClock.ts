import { atom } from 'jotai';
import {
  TIME_CLOCK_FILTERS_DEFAULT,
  TTimeClockInDetails,
  TTimeClockTableFilters,
} from 'types/TTimeClock';

export const timeClockCheckInDetailsAtom = atom<
  TTimeClockInDetails | undefined
>(undefined);

export const timeClockTableFiltersAtom = atom<TTimeClockTableFilters>(
  TIME_CLOCK_FILTERS_DEFAULT
);
