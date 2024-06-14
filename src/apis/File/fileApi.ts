import { useMutation } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';

const createFile = async (branchId: string, images: File[], token: string) => {
  const formData = new FormData();
  images.forEach((image) => {
    formData.append('files', image);
  });

  const response = await fetch(`${BASE_URL}/files`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useUploadImages = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation((images: File[]) => {
    if (!loginResponse?.accessToken) {
      throw new Error('Access token is not available');
    }
    return createFile(branchId!, images, loginResponse.accessToken);
  });
};
