import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios from 'axios';
import { useAtomValue } from 'jotai';
import { useQuery } from 'react-query';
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

interface ReceiptOptions {
  enableAutoPrint?: boolean;
  enableHidePaymentMethod?: boolean;
  enableHideQuantity?: boolean;
  enableHideVat?: boolean;
  enableShowEmployee?: boolean;
  image?: string;
  header?: string;
  footer?: string;
  subtotalText?: string;
  grandtotalText?: string;
}
export const useGetReceiptOptions = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery<ReceiptOptions>({
    queryKey: ['receiptOptions', branchId],
    queryFn: () => axios.get(`${BASE_URL}/business/receiptOptions`, {
      headers: {
        token: loginResponse!.accessToken,
        branchId,
      },
    }).then(x => x.data),
    enabled: !!loginResponse?.accessToken,
    staleTime: 0,
    cacheTime: 0,
  }
  );
};
