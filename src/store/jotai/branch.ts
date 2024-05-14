import axios from 'axios';
import { atomWithStorage, selectAtom } from 'jotai/utils';
import { atomEffect } from 'jotai-effect';
import { TBranch } from 'types/business';

export const selectedBranchAtom = atomWithStorage<TBranch | undefined>(
  '@selectedBranch',
  undefined
);
export const selectedBranchIdAtom = selectAtom(
  selectedBranchAtom,
  (selectedBranch) => selectedBranch?.id
);

export const branchIdAtomEffect = atomEffect((get) => {
  axios.defaults.headers.common.branchId = get(selectedBranchIdAtom);
});
