import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtomValue } from 'jotai';
import { useMutation } from 'react-query';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { ErrorResponse } from 'apis/Invoice/invoiceApi';

interface UploadedFile {
  file: string;
  url: string;
}

const createFile = async (branchId: string, images: File[], token: string): Promise<{ results: UploadedFile[] }> => {
  const formData = new FormData();
  console.log("images", images)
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
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }

  const jsonResponse = await response.json() as { results: UploadedFile[] };
  return jsonResponse; // Keep the structure intact
};

export const useUploadImages = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation<{ results: UploadedFile[] }, Error, File[]>({
    mutationFn: (images) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      if (!branchId) {
        throw new Error('Branch ID is not available');
      }
      return createFile(branchId, images, loginResponse.accessToken);
    },
    onError: (error) => {
      // Optionally log the error or handle it in the UI
      console.error('Error uploading images:', error);
    },
    onSuccess: (data) => {
      console.log('Uploaded files:', data);
    },
  });
};
