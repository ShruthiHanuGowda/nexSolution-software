import { loginResponseAtom } from 'apis/Login/AuthApi';
import axios from 'axios';
import { useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useLocation, useNavigate } from 'react-router-dom';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { CustomerResponse } from 'types/Customer/customer';

import { AppContext } from '@flyksoft/app/App';
import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { appointmentAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/MainAppointmentScreen';
import { appointmentEditInfoAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/AppointmentEditDrawer';
import { CustomerQuery } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';
import { Balance, customerProductHistoryFilter } from '@flyksoft/modules/screens/customer/types';
import { ErrorResponse } from 'apis/Invoice/invoiceApi';
import { useContext } from 'react';
const createCustomer = async (
  branchId: string,
  newCustomer: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/customer`, {
    method: 'POST',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newCustomer),
  });
  if (!response.ok) {
    const errorResponse: ErrorResponse = await response.json() as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const createCustomerShortCut = async (
  branchId: string,
  customer: any
): Promise<any> => {
  const response = await axios.post(`${BASE_URL}/customer/shortcut`, customer, {
    headers: {
      branchId: branchId,
    },
  });

  if (!response) {
    throw new Error('Network response was not ok');
  }
  return response.data;
};
const createNewCustomerShortCut = async (
  branchId: string,
  customer: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/customer/shortcut`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(customer),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};


export interface GetCustomersResponse {
  currentPage: number;
  lastPage: number;
  maxItemsCount: number;
  results: {
    email?: string;
    id: string;
    image?: string;
    membership?: {
      id: string;
      name: string;
      [property: string]: any;
    };
    name: string;
    number?: number;
    phone: string;
    [property: string]: any;
  }[];
  [property: string]: any;
}



const fetchFilteredCustomers = async (
  branchId: string,
  filter: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/customers`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(filter),
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<GetCustomersResponse>;
};

export const useCreateCustomer = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (newService: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createCustomer(branchId!, newService, loginResponse.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('filteredCustomers');
        if (location.pathname.includes('/create')) {
          navigate('/en/customer');
        }
      },
      onError: (error) => {
        console.error('errrr2', error);
        setAlert({
          open: true,
          message: error instanceof Error ? error.message : 'An error occurred',
          severity: 'error',
        });
      },
    }
  );
};

export const useCreateCustomerShortCuts = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAppointmentInfo = useSetAtom(appointmentAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (customer: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createNewCustomerShortCut(
        branchId!,
        customer,
        loginResponse.accessToken
      );
    },
    {
      onSuccess: (data: any) => {
        // data is the response from your createNewCustomerShortCut
        console.log('API Response:', data);

        if (data && data.id && data.name) {
          setAppointmentInfo((prev) => ({
            ...prev,
            customer: {
              label: data.name,
              id: data.id,
              phone: data.phone,
              email: data.email,
            }, // set the customer info in the appointment
          }));
          queryClient.refetchQueries('filteredCustomers');

        } else {
          // Handle error if the response data is invalid or incomplete
          console.error('Invalid customer data received:', data);
        }
      },
      onError: (error) => {
        // Handle error gracefully
        console.error('Error creating customer:', error);
      },
    }
  );
};

export const useCreateCustomerShortCut = (onClose: (customer: any) => void) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAppointmentInfo = useSetAtom(appointmentAtom);
  const setAppointmentEditInfo = useSetAtom(appointmentEditInfoAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (customer: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createNewCustomerShortCut(
        branchId!,
        customer,
        loginResponse.accessToken
      );
    },
    {
      onSuccess: (data: any) => {
        // data is the response from your createNewCustomerShortCut
        console.log('API Response:', data);

        if (data && data.id && data.name) {
          setAppointmentInfo((prev) => ({
            ...prev,
            customer: {
              label: data.name,
              id: data.id,
              phone: data.phone,
              email: data.email,
            }, // set the customer info in the appointment
          }));
          queryClient.refetchQueries('filteredCustomers');
          onClose(data);
        } else {
          // Handle error if the response data is invalid or incomplete
          console.error('Invalid customer data received:', data);
        }
      },
      onError: (error) => {
        // Handle error gracefully
        console.error('Error creating customer:', error);
      },
    }
  );
};

const updateCustomer = async (
  branchId: string,
  updatedCustomer: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/customer`, {
    method: 'PUT',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updatedCustomer),
  });
  if (!response.ok) {
    const errorResponse: ErrorResponse = await response.json() as any; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useGetFilteredCustomer = (filter: CustomerQuery) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);

  const query = useQuery(
    ['filteredCustomers', branchId, filter],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchFilteredCustomers(
        branchId!,
        filter,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => { },
      enabled: !!loginResponse?.accessToken && !!branchId,
    }
  );

  return query;
};

export const useUpdateCustomerMutation = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const setAlert = useSetAtom(alertAtom);

  const mutation = useMutation(
    (updatedCustomer: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateCustomer(
        branchId!,
        updatedCustomer,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('filteredCustomers');
        queryClient.refetchQueries('customerDetails');
        navigate(-1);
      },
      onError: (error) => {
        setAlert({
          open: true,
          message: error instanceof Error ? error.message : 'An error occurred',
          severity: 'error',
        });
      },
    }
  );

  return mutation.mutate;
};


export interface CustomerDetailsResponse {
  address?: string;
  allowOnlineBooking: boolean;
  birthday?: string;
  category: {
    id: string;
    name: string;
    [property: string]: any;
  };
  city?: string;
  country: string;
  customerSince: string;
  email?: string;
  firstName: string;
  gender?: string;
  id: string;
  image?: string;
  lastName: string;
  phone: {
    number: string;
    prefix: string;
    [property: string]: any;
  };
  referredBy?: {
    firstName: string;
    id: string;
    lastName: string;
    [property: string]: any;
  };
  reminderByEmail: boolean;
  reminderBySms: boolean;
  reminderByWhatsapp: boolean;
  [property: string]: any;
}


const fetchCustomerDetails = async (
  customerId: string,
  branchId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/customer/${customerId}/details`, {
    headers: {
      token: token,
      branchId: branchId,
    },
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<CustomerDetailsResponse>;
};
export const useGetCustomerDetails = (customerId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['customerDetails', customerId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchCustomerDetails(
        customerId,
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!customerId && !!loginResponse?.accessToken && !!branchId,
    }
  );
};

const deleteCustomer = async (branchId: string, id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/customer/${id}`, {
    method: 'DELETE',
    headers: {
      token: token,
      branchId: branchId,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useDeleteCustomerMutation = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return deleteCustomer(branchId!, id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('filteredCustomers');
      },
    }
  );
};

export interface CustomerSummaryDetailsResponse {
  address?: string;
  balance: number;
  birthday?: string;
  cancellations: number;
  currencyType: string;
  customerSince: string;
  email?: string;
  id: string;
  image?: string;
  lastVisit: string;
  name: string;
  phone: {
    prefix: string,
    number: string,
  };
  points: number;
  sales: number;
  [property: string]: any;
}

const fetchCustomerSummary = async (
  customerId: string,
  branchId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/customer/${customerId}/summary`, {
    headers: {
      token: token,
      branchId: branchId,
    },
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<CustomerSummaryDetailsResponse>;
};
export const useGetCustomerSummary = (customerId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['customerSummary', customerId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchCustomerSummary(
        customerId,
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!customerId && !!loginResponse?.accessToken && !!branchId,
    }
  );
};


export interface CustomerAppointmentHistoryResponse {
  currentPage: number;
  lastPage: number;
  maxItemsCount: number;
  results: {
    checkoutDate: string;
    currencyType: string;
    date: string;
    employee: string;
    invoiceNumber: string;
    price: number;
    service: string;
    status: string;
    [property: string]: any;
  }[];
  [property: string]: any;
}


const fetchCustomerAppointmentHistory = async (
  branchId: string,
  customerId: string,
  filter: any,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/customer/${customerId}/history/appointment`,
    {
      method: 'POST',
      headers: {
        token: token,
        branchId: branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filter),
    }
  );
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<CustomerAppointmentHistoryResponse>;
};
export const useGetFilteredHistoryAppointment = (customerId: string, filter: any) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const query = useQuery(
    ['filteredCustomerHistoryAppointment', branchId, filter, customerId],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchCustomerAppointmentHistory(
        branchId!,
        customerId,
        filter,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => { },
      enabled: !!loginResponse?.accessToken && !!branchId,
    }
  );

  return query;
};

export interface CustomerProductHistoryResponse {
  currentPage: number;
  lastPage: number;
  maxItemsCount: number;
  results: {
    barcode: string;
    currencyType: string;
    invoiceNumber: string;
    name: string;
    price: number;
    purchaseDate: string;
    quantity: number;
    total: number;
    [property: string]: any;
  }[];
  [property: string]: any;
}

const fetchCustomerProductHistory = async (
  branchId: string,
  customerId: string,
  filter: any,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/customer/${customerId}/history/product`,
    {
      method: 'POST',
      headers: {
        token: token,
        branchId: branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filter),
    }
  );
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<CustomerProductHistoryResponse>;
};
export const useGetFilteredHistoryProduct = (customerId: string, filter: customerProductHistoryFilter) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);

  const query = useQuery(
    ['filteredCustomerHistoryProduct', branchId, filter, customerId],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchCustomerProductHistory(
        branchId!,
        customerId,
        filter,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => { },
      enabled: !!loginResponse?.accessToken && !!branchId,
    }
  );

  return query;
};


export interface GetCardsResponse {
  creditCards: {
    cardNumber: string;
    date: string;
    id: string;
    name: string;
    type: "masterCard" | "visaCard";
    [property: string]: any;
  }[];
  giftCards: {
    balance: number;
    code: string;
    currencyType: string;
    id: string;
    purchaseDate: string;
    [property: string]: any;
  }[];
  [property: string]: any;
}



const fetchCustomerCards = async (
  customerId: string,
  branchId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/customer/${customerId}/cards`, {
    headers: {
      token: token,
      branchId: branchId,
    },
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<GetCardsResponse>;
};
export const useGetCustomerCards = (customerId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['customerCards', customerId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchCustomerCards(
        customerId,
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!customerId && !!loginResponse?.accessToken && !!branchId,
    }
  );
};

const deleteCustomerCard = async (
  branchId: string,
  id: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/card/${id}`, {
    method: 'DELETE',
    headers: {
      token: token,
      branchId: branchId,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useDeleteCustomerCardMutation = () => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (id: string) => {
      if (!loginResponse?.accessToken || !id) {
        throw new Error('Access token is not available');
      }
      return deleteCustomerCard(branchId!, id, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('customerCards');
      },
    }
  );
};

const updateCustomerBalance = async (
  branchId: string,
  customerId: string,
  balance: Balance,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/customer/${customerId}/balance`, {
    method: 'PATCH',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(balance),
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json();
};

export const useGetCustomerBalance = (customerId: string) => {
  const { printUpdatedData, setPrintUpdatedData }: any = useContext(AppContext);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  const mutation = useMutation(
    (balance: Balance) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateCustomerBalance(
        branchId!,
        customerId,
        balance,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: (data) => {
        queryClient.refetchQueries('customerSummary');
        queryClient.refetchQueries('balanceHistory');
        queryClient.invalidateQueries('invoiceDetail');
        setPrintUpdatedData(data);
      },
      onError: (error: any) => {
        console.error('Error updating balance:', error.message);
        // Handle additional error logic, such as displaying an error message to the user.
      },
    }
  );

  return mutation.mutate;
};

export interface SetCustomerHistoryBalanceResponse {
  currentPage: number;
  lastPage: number;
  maxItemsCount: number;
  results: {
    addedBy: string;
    amount: number;
    currencyType: string;
    date: string;
    id: number;
    method: "cash" | "cheque" | "creditCard";
    type: "payable" | "receivable";
    [property: string]: any;
  }[];
  [property: string]: any;
}


const fetchBalanceHistory = async (
  customerId: string,
  page: number,
  branchId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/customer/${customerId}/history/balance?page=${page}&itemCount=15`,
    {
      headers: {
        token: token,
        branchId: branchId,
      },
    }
  );
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<SetCustomerHistoryBalanceResponse>;
};
export const useGetBalanceHistory = (customerId: string, page: number) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['balanceHistory', customerId, branchId, page],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchBalanceHistory(
        customerId,
        page,
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!customerId && !!loginResponse?.accessToken && !!branchId,
    }
  );
};

const addTimeLine = async (
  branchId: string,
  customerId: string,
  timeLine: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/customer/${customerId}/timeLine`, {
    method: 'POST',
    headers: {
      token: token,
      branchId: branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(timeLine),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useAddTimeLine = (customerId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (timeLine) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return addTimeLine(
        branchId!,
        customerId,
        timeLine,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('customerTimeLines');
      },
    }
  );
};


export interface CustomerMembershipDetailsResponse {
  currentPage: number;
  lastPage: number;
  maxItemsCount: number;
  results: {
    expiresOn: string;
    id: string;
    items: {
      initialQuantity: number;
      name: string[];
      quantity: number;
      usedQuantity: number;
      [property: string]: any;
    }[];
    membership: string;
    status: "active" | "cancelled" | "expired";
    [property: string]: any;
  }[];
  [property: string]: any;
}


const fetchMemberShips = async (
  branchId: string,
  customerId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/customer/${customerId}/memberships`,
    {
      headers: {
        token: token,
        branchId,
      },
    }
  );
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<CustomerMembershipDetailsResponse>;
};
export const useGetMemberships = (customerId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['memberships', customerId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchMemberShips(
        branchId!,
        customerId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!customerId && !!loginResponse?.accessToken && !!branchId,
    }
  );
};


export interface CustomerMembershipWithIdDetailsResponse {
  autoRenew: boolean;
  createdAt: string;
  currencyType: string;
  customer: {
    customerSince: string;
    firstName: string;
    image?: string;
    lastName: string;
    [property: string]: any;
  };
  id: string;
  items: {
    id: string;
    names?: string[];
    price: number;
    quantity: number;
    [property: string]: any;
  }[];
  membership: string;
  price: number;
  productDiscount: number;
  serviceDiscount: number;
  status: "active" | "canceled" | "expired";
  [property: string]: any;
}

const fetchMemberShipDetails = async (
  customerId: string,
  membershipId: string,
  branchId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/customer/${customerId}/membership/${membershipId}/details`,
    {
      headers: {
        token: token,
        branchId: branchId,
      },
    }
  );
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<CustomerMembershipWithIdDetailsResponse>;
};
export const useGetMembershipDetails = (
  customerId: string,
  membershipId: string
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['membershipDetails', customerId, membershipId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchMemberShipDetails(
        customerId,
        membershipId,
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!customerId && !!membershipId && !!loginResponse?.accessToken,
    }
  );
};

const fetchMemberShipHistory = async (
  customerId: string,
  membershipId: string,
  branchId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/customer/${customerId}/membership/${membershipId}/history`,
    {
      headers: {
        token: token,
        branchId: branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useGetMembershipHistory = (
  customerId: string,
  membershipId: string,
  branchId: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['membershipHistory', customerId, membershipId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchMemberShipHistory(
        customerId,
        membershipId,
        branchId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!customerId && !!membershipId && !!loginResponse?.accessToken,
    }
  );
};

const cancelMembership = async (
  branchId: string,
  customerId: string,
  { date, membershipId }: { date: any; membershipId: string },
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/customer/${customerId}/membership/${membershipId}/cancel`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        branchId: branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(date),
    }
  );
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json();
};

export const useCancelMembership = (customerId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  return useMutation(
    ({ date, membershipId }: { date: any; membershipId: string }) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return cancelMembership(
        branchId!,
        customerId,
        { date, membershipId },
        loginResponse.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('memberships');
      },
    }
  );
};

export interface CustomerPackageDetailsResponse {
  currentPage: number;
  lastPage: number;
  maxItemsCount: number;
  results: {
    currencyType: string;
    expireDate: string;
    id: string;
    items: {
      groupPrice: number;
      initialQuantity: number;
      name: string[];
      price: number;
      quantity: number;
      usedQuantity: number;
      [property: string]: any;
    }[];
    package: string;
    total?: number;
    type: "manualPackage" | "package";
    [property: string]: any;
  }[];
  [property: string]: any;
}

const fetchCustomerPackages = async (
  customerId: string,
  branchId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/customer/${customerId}/packages`, {
    headers: {
      token: token,
      branchId: branchId,
      customerId: customerId,
    },
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<CustomerPackageDetailsResponse>;
};
export const useGetCustomerPackages = (customerId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['customerPackages', customerId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchCustomerPackages(
        customerId,
        branchId!,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!customerId && !!loginResponse?.accessToken && !!branchId,
    }
  );
};

export interface GetCustomerTimeLinesResponse {
  currentPage: number;
  lastPage: number;
  maxItemsCount: number;
  results: {
    date: string;
    id?: string;
    note?: string;
    type: "appointment" | "invoice" | "note";
    duration?: string;
    employee?: string;
    service?: string;
    status?: string;
    time?: string;
    cash?: number;
    creditCard?: number;
    currencyType?: string;
    invoiceNumber?: string;
    items?: {
      employee?: string;
      name: string;
      price: number;
      [property: string]: any;
    }[];
    totalPrice?: number;
    [property: string]: any;
  }[];
  [property: string]: any;
}

const fetchTimeLines = async (
  branchId: string,
  customerId: string,
  timeLineFilter: string,
  page: number,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/customer/${customerId}/timeLines?filter=${timeLineFilter}&page=${page}&itemCount=10`,
    {
      headers: {
        token: token,
        branchId,
        id: customerId,
      },
    }
  );
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<GetCustomerTimeLinesResponse>;
};
export const useGetTimeLines = (customerId: string, page: number, timeLineFilter: "all" | "appointment" | "invoice" | "note") => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['customerTimeLines', customerId, page, branchId, timeLineFilter],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchTimeLines(
        branchId!,
        customerId,
        timeLineFilter,
        page,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!customerId && !!loginResponse?.accessToken,
    }
  );
};

const fetchTimeLine = async (
  customerId: string,
  branchId: string,
  timelineId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/customer/${customerId}/timeLine/${timelineId}`,
    {
      headers: {
        token: token,
        branchId: branchId,
        id: customerId,
        timeline: timelineId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};
export const useGetTimeLine = (
  customerId: string,
  branchId: string,
  timelineId: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['customerTimeLine', customerId, timelineId, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchTimeLine(
        customerId,
        branchId,
        timelineId,
        loginResponse?.accessToken
      );
    },
    {
      enabled: !!customerId && !!timelineId && !!loginResponse?.accessToken,
    }
  );
};

const deleteTimeLine = async (
  branchId: string,
  customerId: string,
  timelineId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/customer/${customerId}/timeLine/${timelineId}`,
    {
      method: 'DELETE',
      headers: {
        token: token,
        branchId: branchId,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useDeleteTimeLine = (customerId: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (timelineId: string) => {
      if (!loginResponse?.accessToken || !customerId) {
        throw new Error('Access token is not available');
      }
      return deleteTimeLine(
        branchId!,
        customerId,
        timelineId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('customerTimeLines');
      },
    }
  );
};
export const useGetCustomersQuery = (query: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery<{ results: CustomerResponse[] }>(
    ['customers', query, branchId],
    () => axios.get(`${BASE_URL}/search/customer/${query}`).then((x) => x.data),
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

export interface SearchCustomerSummaryDetailsResponse {
  results: {
    customerSince: string;
    email: string;
    id: string;
    image?: string;
    membership?: {
      expiersOn: string;
      id: string;
      name: string;
      [property: string]: any;
    }[];
    name: string;
    phone: string;
    [property: string]: any;
  }[];
  [property: string]: any;
}

const fetchSearchCustomers = async (
  branchId: string,
  query: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/search/customer/${query}`, {
    headers: {
      token: token,
      branchId,
    },
  });
  if (!response.ok) {
    const json = await response.json() as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<SearchCustomerSummaryDetailsResponse>;
};
export const useGetSearchCustomers = (query: string) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['searchCustomers', query, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchSearchCustomers(branchId!, query, loginResponse?.accessToken);
    },
    {
      enabled: !!query && !!loginResponse?.accessToken && !!branchId,
    }
  );
};

export const exportCustomerApi = async (): Promise<any> => {
  const response = await axios.get(`${BASE_URL}/export/customer`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};

export const importCustomerApi = async (file: FormData): Promise<any> => {
  const response = await axios.post(`${BASE_URL}/import/customer`, file, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
};
