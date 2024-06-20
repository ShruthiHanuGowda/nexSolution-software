import { BASE_URL } from '@flyksoft/helpers/constants';
import axios from 'axios';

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
  enableAutoPrint:boolean;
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
