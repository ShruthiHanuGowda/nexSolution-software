import { useQuery } from 'react-query';
import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios from 'axios';
import { useAtomValue } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';

export interface receiptDetilasProps {
  margin: {
    right: number;
    left: number;
    top: number;
    bottom: number;
  };
  header: string;
  footer: string;
  dateType: 'date' | 'time' | 'dateTime';
  discountText: string;
  vatText: string;
  changeText: string;
  subtotalText: string;
  grandtotalText: string;
  enableShowEmployee: boolean;
  enableHideQuantity: boolean;
  enableHideVat: boolean;
  enableAutoPrint: boolean;
  enableHideChange: boolean;
  enableHidePaymentMethod: boolean;
  image?: string;
}

export const getReceiptDetials = async (): Promise<receiptDetilasProps> => {
  const response = await axios.get(`${BASE_URL}/business/receiptOptions`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const updateReceiptDetials = async (
  data: receiptDetilasProps
): Promise<receiptDetilasProps> => {
  const response = await axios.put(`${BASE_URL}/business/receiptOptions`, {
    ...data,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const updateReceiptDetialsImage = async (
  image: string
): Promise<receiptDetilasProps> => {
  const response = await axios.patch(`${BASE_URL}/business/receiptImage`, {
    image,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const deleteReceiptDetialsImage =
  async (): Promise<receiptDetilasProps> => {
    const response = await axios.delete(`${BASE_URL}/business/receiptImage`);
    if (response.status !== 200) {
      throw new Error(response.statusText);
    }
    return response.data;
  };

const fetchReceiptOptions = async (branchId: string, token: string) => {
  const response = await fetch(`${BASE_URL}/business/receiptOptions`, {
    headers: {
      token: token,
      branchId,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useGetReceiptOptions = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['receiptOptions', branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchReceiptOptions(branchId!, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
      staleTime: 0,
      cacheTime: 0,
    }
  );
};
