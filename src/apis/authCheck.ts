import axios from 'axios';
import { useAtomValue } from 'jotai';
import { useEffect } from 'react';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { loginResponseAtom } from './Login/AuthApi';

export const authChecker = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  useEffect(() => {
    axios.defaults.headers.common.branchId = branchId;
  }, [branchId])

  if (!loginResponse?.accessToken) {
    throw new Error('Access token is not available');
  }

  if (!branchId) {
    throw new Error('branchId is not available');
  }

  return { branchId, token: loginResponse.accessToken };
};
