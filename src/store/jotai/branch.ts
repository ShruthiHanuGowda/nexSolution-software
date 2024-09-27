import { atomWithStorage, selectAtom } from 'jotai/utils';
import { TBranch } from 'types/business';

export const selectedBranchAtom = atomWithStorage<TBranch | undefined>(
  '@selectedBranch',
  undefined
);
export const selectedBranchIdAtom = selectAtom(
  selectedBranchAtom,
  (selectedBranch) => selectedBranch?.id
);

