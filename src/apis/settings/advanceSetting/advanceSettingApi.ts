import { BASE_URL } from '@flyksoft/helpers/constants';
import axios from 'axios';

export interface getAdvancedSettingResult {
  paymentMethods: string;
  tipButtons: string;
  tipOptions: {
    isActive: boolean;
    onlyContainProducts: boolean;
  };
  signatureOptions: {
    isActive: boolean;
  };
  checkPayments: {
    isActive: boolean;
  };
  calculatorForCash: {
    isActive: boolean;
  };
  employeeAssignments: {
    services: boolean;
    products: boolean;
    giftCards: boolean;
    packages: boolean;
  };
}
export const getadvancedSetting =
  async (): Promise<getAdvancedSettingResult> => {
    const response = await axios.get(`${BASE_URL}/business/advancedOptions`);
    if (response.status !== 200) {
      throw new Error(response.statusText);
    }
    return response.data;
  };

export const updatePeymentMethod = async (
  paymentMethods: string
): Promise<any> => {
  const response = await axios.patch(`${BASE_URL}/business/paymentMethod`, {
    paymentMethods: paymentMethods,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const updatetipButtons = async (tipButtons: string): Promise<any> => {
  const response = await axios.patch(`${BASE_URL}/business/tipButtons`, {
    tipButtons: tipButtons,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const updatetipOptions = async ({
  isActive,
  onlyContainProducts,
}: {
  isActive: boolean;
  onlyContainProducts: boolean;
}): Promise<any> => {
  const response = await axios.patch(`${BASE_URL}/business/tipOptions`, {
    isActive,
    onlyContainProducts,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const updatesignatureOptions = async (
  isActive: boolean
): Promise<any> => {
  const response = await axios.patch(`${BASE_URL}/business/signatureOptions`, {
    isActive,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const updatescheckPayments = async (isActive: boolean): Promise<any> => {
  const response = await axios.patch(
    `${BASE_URL}/business/checkPayments`,
    isActive
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const updatecalculatorForCash = async (
  isActive: boolean
): Promise<any> => {
  const response = await axios.patch(`${BASE_URL}/business/calculatorForCash`, {
    isActive,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const updateemployeeAssignments = async ({
  services,
  products,
  giftCards,
  packages,
}: {
  services: boolean;
  products: boolean;
  giftCards: boolean;
  packages: boolean;
}): Promise<any> => {
  const response = await axios.patch(
    `${BASE_URL}/business/employeeAssignments`,
    { services, products, giftCards, packages }
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface VAtResult {
  results: {
    id: string;
    amount: number;
  }[];
}

export const getVATList = async (): Promise<VAtResult> => {
  const response = await axios.get(`${BASE_URL}/vats`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const deleteVAT = async (id: string): Promise<any> => {
  const response = await axios.delete(`${BASE_URL}/vat/${id}`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const updateVAT = async ({
  id,
  amount,
}: {
  id: string;
  amount: number;
}): Promise<VAtResult> => {
  const response = await axios.put(`${BASE_URL}/vat`, { id, amount });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const createVAT = async (amount: number): Promise<VAtResult> => {
  const response = await axios.post(`${BASE_URL}/vat`, { amount });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};
