import { BASE_URL } from '@flyksoft/helpers/constants';
import axios from 'axios';

export const postCreateNewGiftCards = async (data: any) => {
  const response = await axios.post(`${BASE_URL}/giftcard`, data);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const getAllGiftCards = async (page: number, itemCount: number) => {
  const response = await axios.get(`${BASE_URL}/giftcards`, {
    params: { page, itemCount },
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};
