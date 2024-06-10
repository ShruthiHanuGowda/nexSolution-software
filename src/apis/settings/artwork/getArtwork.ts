import { BASE_URL } from '@flyksoft/helpers/constants';
import axios from 'axios';
import { giftCardArtwork } from 'types/Setting/GiftCards/giftCards';

export const getAllGiftCardsArtWork = async (): Promise<giftCardArtwork> => {
  const response = await axios.get(`${BASE_URL}/giftcard/artworks`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const postGiftCardArtWork = async (image: string): Promise<any> => {
  const response = await axios.post(`${BASE_URL}/giftcard/artwork`, { image });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const deleteGiftCardArtWork = async (id: string): Promise<any> => {
  const response = await axios.delete(`${BASE_URL}/giftcard/artwork/${id}`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};
