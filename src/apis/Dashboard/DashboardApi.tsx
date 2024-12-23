import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios from 'axios';
import { useAtomValue } from 'jotai';
import { useQuery } from 'react-query';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';

export interface dailyInformationApiResult {
  appointmentsCompleted: {
    total: number;
    completed: number;
  };
  onlineCustomers: {
    total: number;
    online: number;
  };
  newCustomers: {
    total: number;
    new: number;
  };
}
export const DashBoarddailyInformationApi =
  async (): Promise<dailyInformationApiResult> => {
    const response = await axios.get(`${BASE_URL}/dailyInformation`);
    if (response.status !== 200) {
      throw new Error(response.statusText);
    }
    return response.data;
  };

export interface DashBoardsalesGraphResult {
  appointmentCount: number;
  totalValue: number;
  currencyType: string;
  results: {
    date: string;
    price: number;
  }[];
}

export const DashBoardsalesGraphApi = async (
  startDate: string,
  endDate?: string | null
): Promise<DashBoardsalesGraphResult> => {
  const response = await axios.get(`${BASE_URL}/salesGraph`, {
    params: { startDate, endDate },
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface DashBoardTopEmployeesResult {
  maxItemsCount: number;
  currentPage: number;
  lastPage: number;
  results: {
    id: string;
    name: string;
    image: string;
    createdAt: string;
    hoursOfWork: number;
    servicesDone: number;
    phone: {
      prefix: string;
      number: string;
    };
    email: string;
  }[];
}
export const DashBoardTopEmployeesApi = async (
  startDate: string,
  endDate?: string,
  page?: number,
  itemCount?: number
): Promise<DashBoardTopEmployeesResult> => {
  const response = await axios.get(`${BASE_URL}/topEmployees`, {
    params: { startDate, endDate, page, itemCount },
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export interface DashBoardTodoListApiResult {
  maxItemsCount: number;
  currentPage: number;
  lastPage: number;
  results: {
    id: string;
    date: string;
    name: string;
    status: string;
    description: string;
  }[];
}

export const DashBoardTodoListApi = async (
  startDate: string,
  endDate?: string,
  page?: number,
  itemCount?: number
): Promise<DashBoardTodoListApiResult> => {
  const response = await axios.get(`${BASE_URL}/todos`, {
    params: { startDate, endDate, page, itemCount },
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

const fetchDailyInformation = async (branchId: string, token: string) => {
  const response = await fetch(`${BASE_URL}/dailyInformation`, {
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
export const useGetDailyInformation = (): any => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['dailyInformation', branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchDailyInformation(branchId!, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const fetchSaleInfo = async (
  branchId: string,
  startDate: string,
  endDate: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/salesGraph?startDate=${startDate}`,
    {
      headers: {
        token: token,
        branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetSaleInfo = (startDate: string, endDate: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['saleInformation', branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchSaleInfo(
        branchId!,
        startDate,
        endDate,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export const useGetNewSaleInfo = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['newSaleInformation', branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchNewSaleInfo(
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const fetchNewSaleInfo = async (
  branchId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/salesChart`,
    {
      headers: {
        token: token,
        branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

const fetchTopEmployees = async (
  branchId: string,
  startDate: string,
  endDate: string,
  page: number,
  itemCount: number,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/topEmployees?startDate=${startDate}&endDate=${endDate}&page=${page}&itemCount=${itemCount}`,
    {
      headers: {
        token: token,
        branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useGetTopEmployees = (
  startDate: string,
  endDate: string,
  page: number,
  itemCount: number
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['topEmployees', branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchTopEmployees(
        branchId!,
        startDate,
        endDate,
        page,
        itemCount,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const fetchTodos = async (
  branchId: string,
  startDate: string,
  endDate: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/todos?startDate=${startDate}&endDate=${endDate}`,
    {
      headers: {
        token: token,
        branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useGetTodos = (startDate: string, endDate: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['todos', branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchTodos(
        branchId!,
        startDate,
        endDate,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};
