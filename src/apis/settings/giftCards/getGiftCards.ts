import { BASE_URL } from '@flyksoft/helpers/constants';
import axios from 'axios';
import {
  GiftCardsDetailsProps,
  GiftCardsResultProps,
} from 'types/Setting/GiftCards/giftCards';
import { boolean } from 'yup';

export const postCreateNewGiftCards = async (data: any) => {
  const response = await axios.post(`${BASE_URL}/giftcard`, data);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};
export const editNewGiftCards = async (data: any) => {
  const response = await axios.put(`${BASE_URL}/giftcard`, data);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};
export const deleteGiftCards = async (id: string) => {
  const response = await axios.delete(`${BASE_URL}/giftcard/${id}`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const SendEmailGiftCards = async (data: {
  id: string;
  email: string;
  note: string;
}) => {
  const response = await axios.post(`${BASE_URL}/giftcard/sendEmail`, data);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface getAllGiftCardsRequest {
  page: number;
  itemCount: number;
  query: string | undefined;
}
export const getAllGiftCards = async (
  data: getAllGiftCardsRequest
): Promise<GiftCardsResultProps> => {
  const response = await axios.get(`${BASE_URL}/giftcards`, {
    params: data,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};
export const getGiftCardsDetails = async (
  id: string
): Promise<GiftCardsDetailsProps> => {
  const response = await axios.get(`${BASE_URL}/giftcard/${id}/details`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const posttoggleGiftcardNumber = async (
  autoGenerateNumber: boolean
): Promise<any> => {
  const response = await axios.patch(`${BASE_URL}/toggle/giftcardNumbers`, {
    autoGenerateNumber,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const postGiftcardNumber = async (): Promise<{
  number: string;
  autoGenerateNumber: true;
}> => {
  const response = await axios.get(`${BASE_URL}/giftcardNumbers`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};
