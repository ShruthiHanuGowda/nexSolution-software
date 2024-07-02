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
  startDate: string | null;
  endDate: string | null;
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
  results: {
    barcode: string;
    brand: string;
    businessCost: number;
    categoryName: string;
    currencyType: string;
    id: string;
    name: string;
    quantity: number;
    vat: number;
    checked?: boolean;
  }[];
  currentPage: number;
  lastPage: number;
  maxItemsCount: number;
}

export const searchBackBarProduct = async (
  query: string,
  page?: number,
  itemCount?: number
): Promise<searchBackBarProductResult> => {
  const response = await axios.get(`${BASE_URL}/search/backbarProducts/`, {
    params: {
      page,
      query,
      itemCount,
    },
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  const data = {
    ...response.data,
    results: response.data.results.map((result: any) => ({
      ...result,
      checked: false,
    })),
  };

  // console.log({ data });
  return data;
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
