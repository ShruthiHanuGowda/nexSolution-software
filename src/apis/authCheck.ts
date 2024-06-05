import { useAtomValue } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { loginResponseAtom } from './Login/AuthApi';

export const authChecker = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);

  if (!loginResponse?.accessToken) {
    throw new Error('Access token is not available');
  }

  if (!branchId) {
    throw new Error('branchId is not available');
  }

  return { branchId, token: loginResponse.accessToken };
};
