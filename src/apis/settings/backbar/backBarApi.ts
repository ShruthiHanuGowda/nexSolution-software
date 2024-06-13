import { BASE_URL } from '@flyksoft/helpers/constants';
import axios from 'axios';

export interface allBackbarResult {
  maxItemsCount: number;
  currentPage: number;
  lastPage: number;
  results: {
    id: string;
    backbarNumber: number;
    date: string;
    quantity: number;
    total: number;
  }[];
}
export interface allBackbarProps {
  startDate: string;
  endDate: string;
  page: number;
  itemCount: number;
}

export const getAllBackBar = async (
  data: allBackbarProps
): Promise<allBackbarResult> => {
  const response = await axios.get(`${BASE_URL}/backbars`, {
    params: { ...data },
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface createBackBarProps {
  date: string;
  items: {
    product: string;
    employee: string;
    quantity: number;
    busienssCost: number;
  }[];
}

export const createBackBar = async (data: createBackBarProps): Promise<any> => {
  const response = await axios.post(`${BASE_URL}/backbar`, {
    ...data,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface updateBackBarProps {
  id: string;
  date: string;
  items: {
    product: string;
    employee: string;
    quantity: number;
    busienssCost: number;
  }[];
}
export const updateBackBar = async (data: updateBackBarProps): Promise<any> => {
  const response = await axios.put(`${BASE_URL}/backbar`, {
    ...data,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const deleteBackBar = async (id: string): Promise<any> => {
  const response = await axios.delete(`${BASE_URL}/backbar/${id}`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface detailsBackBarResponse {
  backbarNumber: string;
  date: string;
  total: number;
  items: {
    product: {
      id: string;
      name: string;
      barcode: string;
    };
    employee: {
      id: string;
      name: string;
    };
    quantity: number;
    businessCost: number;
    total: number;
  }[];
  currencyType: string;
}
export const detailsBackBar = async (
  id: string
): Promise<detailsBackBarResponse> => {
  const response = await axios.get(`${BASE_URL}/backbar/${id}/details`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface searchBackBarProductResult {
  results: [
    {
      id: string;
      name: string;
      products: {
        id: string;
        name: string;
        barcode: string;
        businessCost: number;
        currencyType: string;
      }[];
    },
  ];
}

export const searchBackBarProduct = async (
  query: string
): Promise<searchBackBarProductResult> => {
  const response = await axios.get(
    `${BASE_URL}/search/backbarProducts/${query}`
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface searchBackBarEmploeeProps {
  results: {
    id: string;
    name: string;
  }[];
}
export const searchBackBarEmploee = async (
  query: string
): Promise<searchBackBarEmploeeProps> => {
  const response = await axios.get(`${BASE_URL}/search/employee/${query}`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};
