import { BASE_URL } from '@flyksoft/helpers/constants';
import axios from 'axios';

export interface getAllGiftCardsPromoteRequest {
  page: number;
  itemCount: number;
  // query: string | undefined;
}
export interface getAllGiftCardsPromoteResponse {
  currencyType: string;
  maxItemsCount: number;
  currentPage: number;
  lastPage: number;
  results: {
    id: string;
    name: string;
    description: string;
    value: 0;
    price: 0;
    startDate: string;
    endDate: string;
  }[];
}
export const getAllGiftCardsPromote = async (
  data: getAllGiftCardsPromoteRequest
): Promise<getAllGiftCardsPromoteResponse> => {
  const response = await axios.get(`${BASE_URL}/giftcardPromotions`, {
    params: data,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface giftCardPromoteDetailsResponse {
  id: string;
  name: string;
  description: string;
  value: number;
  price: number;
  startDate: string;
  endDate: string;
  image: string;
}
export const getGiftCardsPromoteDetails = async (
  id: string
): Promise<giftCardPromoteDetailsResponse> => {
  const response = await axios.get(
    `${BASE_URL}/giftcardPromotion/${id}/details`
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface UpdateGiftCardPromoteRequest {
  id?: string;
  name: string;
  description: string;
  value: number;
  price: number;
  startDate: string;
  endDate: string;
  image: string;
}
export interface UpdateGiftCardPromoteRequesttemp {
  id?: string;
  name: string;
  description: string;
  value: number;
  price: number;
  startDate: string | null;
  endDate: string | null;
  image: string;
}
export const UpdateGiftCardPromote = async (
  data: UpdateGiftCardPromoteRequest
): Promise<any> => {
  let dataTemp: UpdateGiftCardPromoteRequesttemp = { ...data };
  // console.log('============>',data.endDate,data.startDate,data,dataTemp)
  if (data.endDate === '') {
    dataTemp = { ...dataTemp, endDate: null };
  }
  if (data.startDate === '') {
    dataTemp = { ...dataTemp, startDate: null };
  }
  // console.log('========', dataTemp);
  const response = await axios.put(`${BASE_URL}/giftcardPromotion`, {
    ...dataTemp,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface postNewGiftCardPromoteRequest {
  name: string;
  description: string;
  value: number;
  price: number;
  startDate: string;
  endDate: string;
  image: string;
  id?: string;
}

export interface postNewGiftCardPromoteRequesttemp {
  name: string;
  description: string;
  value: number;
  price: number;
  startDate: string | null;
  endDate: string | null;
  image: string;
  id?: string;
}

export const postNewGiftCardPromote = async (
  data: postNewGiftCardPromoteRequest
): Promise<any> => {
  let dataTemp: postNewGiftCardPromoteRequesttemp = { ...data };

  // console.log('=======÷=====>',data.endDate,data.startDate,data)
  if (data.endDate === '') {
    dataTemp = { ...dataTemp, endDate: null };
  }
  if (data.startDate === '') {
    dataTemp = { ...dataTemp, startDate: null };
  }
  const response = await axios.post(`${BASE_URL}/giftcardPromotion`, {
    ...dataTemp,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const deleteGiftCardsPromote = async (id: string): Promise<any> => {
  const response = await axios.delete(`${BASE_URL}/giftcardPromotion/${id}`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};
