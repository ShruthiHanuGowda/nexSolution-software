import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { finalCheckoutAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/FinalCheckoutDrawer';
import { paymentDrawerAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/PaymentDrawer';
const fetchInvoiceDetail = async (id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/invoice/${id}/details`, {
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetInvoiceDetail = (id: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['invoiceDetail', id],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchInvoiceDetail(id, loginResponse?.accessToken);
    },
    {
      enabled: !!id && !!loginResponse?.accessToken,
    }
  );
};

const updateInvoiceCustomer = async (
  invoiceId: string,
  customer: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/customer`, {
    method: 'PATCH',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(customer),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useUpdateInvoiceCustomer = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (customer: any) => {
      if (!loginResponse?.accessToken || !invoiceId) {
        throw new Error('Access token is not available');
      }
      return updateInvoiceCustomer(
        invoiceId,
        customer,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
      },
    }
  );
};

const updateInvoicePriceItem = async (
  invoiceId: string,
  type: string,
  itemID: string,
  price: any,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/${type}/${itemID}/changePrice`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(price),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useUpdateInvoicePriceItem = (
  invoiceId: string,
  type: string,
  itemID: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (price: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateInvoicePriceItem(
        invoiceId,
        type,
        itemID,
        price,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
        queryClient.refetchQueries('appointments');
      },
    }
  );
};

const deleteInvoiceItem = async (
  invoiceId: string,
  type: string,
  itemId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/${type}/${itemId}`,
    {
      method: 'DELETE',
      headers: {
        token: token,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useDeleteInvoiceItem = (invoiceId: string, type: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (itemId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return deleteInvoiceItem(
        invoiceId,
        type,
        itemId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
      },
    }
  );
};

const addInvoiceService = async (
  invoiceId: string,
  serviceID: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/addService`, {
    method: 'POST',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      service: serviceID,
    }),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useAddInvoiceService = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (serviceID: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return addInvoiceService(
        invoiceId,
        serviceID,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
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

const addInvoiceProduct = async (
  invoiceId: string,
  productId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/addProduct`, {
    method: 'POST',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      product: productId,
    }),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useAddInvoiceProduct = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (productId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return addInvoiceProduct(
        invoiceId,
        productId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
      },
    }
  );
};

const updateInvoiceProductPriceItem = async (
  invoiceId: string,
  type: string,
  itemID: string,
  price: any,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/${type}/${itemID}/changeQuantity`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(price),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useUpdateInvoiceProductPriceItem = (
  invoiceId: string,
  type: string,
  itemID: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (price: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateInvoiceProductPriceItem(
        invoiceId,
        type,
        itemID,
        price,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
      },
    }
  );
};

const addInvoiceMembership = async (
  invoiceId: string,
  membershipId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/addMembership`,
    {
      method: 'POST',
      headers: {
        token: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        membership: membershipId,
      }),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useAddInvoiceMembership = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (membershipId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return addInvoiceMembership(
        invoiceId,
        membershipId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
      },
    }
  );
};

const changeInvoiceEmployee = async (
  invoiceId: string,
  type: string,
  itemId: string,
  employeeId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/${type}/${itemId}/changeEmployee`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        employee: employeeId,
      }),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useUpdateInvoiceEmployee = (
  invoiceId: string,
  type: string,
  itemId: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (employeeId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return changeInvoiceEmployee(
        invoiceId,
        type,
        itemId,
        employeeId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
        queryClient.refetchQueries('appointments');
        queryClient.refetchQueries('appointmentDetails');
      },
    }
  );
};

const fetchPayInformation = async (token: string) => {
  const response = await fetch(`${BASE_URL}/invoice/payInformation`, {
    headers: {
      token: token,
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetPayInformation = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    'payInformation',

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchPayInformation(loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};

const updateInvoicePay = async (
  invoiceId: string,
  payInfo: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/pay`, {
    method: 'POST',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payInfo),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const usePostInvoicePay = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const [paymentDrawer, setPaymentDrawer] = useAtom(paymentDrawerAtom);
  const setFinalCheckout = useSetAtom(finalCheckoutAtom);

  return useMutation(
    (payInfo: any) => {
      if (!loginResponse?.accessToken || !invoiceId) {
        throw new Error('Access token is not available');
      }
      return updateInvoicePay(invoiceId, payInfo, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        setFinalCheckout(paymentDrawer);
        setPaymentDrawer('');
        queryClient.refetchQueries('invoiceDetail');
        queryClient.refetchQueries('appointments');
        queryClient.refetchQueries('appointmentDetails');
      },
    }
  );
};

const addInvoicePackage = async (
  invoiceId: string,
  packageId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/addPackage`, {
    method: 'POST',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      package: packageId,
    }),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useAddInvoicePackage = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    (packageId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return addInvoicePackage(
        invoiceId,
        packageId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
      },
    }
  );
};

const createInvoice = async (token: string) => {
  const response = await fetch(`${BASE_URL}/invoice`, {
    method: 'POST',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useCreateInvoice = () => {
  const loginResponse = useAtomValue(loginResponseAtom);

  return useMutation(
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createInvoice(loginResponse?.accessToken);
    },
    {
      onSuccess: () => {},
    }
  );
};

const applyInvoicePackageDiscount = async (
  invoiceId: string,
  type: string,
  itemId: string,
  packageId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/${type}/${itemId}/applyPackage`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        package: packageId,
      }),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useApplyInvoicePackageDiscount = (
  invoiceId: string,
  type: string,
  itemId: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (packageId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return applyInvoicePackageDiscount(
        invoiceId,
        type,
        itemId,
        packageId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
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

const clearInvoiceDiscount = async (
  invoiceId: string,
  type: string,
  itemId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/${type}/${itemId}/clearDiscounts`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        'Content-Type': 'application/json',
      },
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useClearInvoiceDiscount = (
  invoiceId: string,
  type: string,
  itemId: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();

  return useMutation(
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return clearInvoiceDiscount(
        invoiceId,
        type,
        itemId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
      },
    }
  );
};

const applyInvoiceMembershipDiscount = async (
  invoiceId: string,
  type: string,
  itemId: string,
  membershipId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/${type}/${itemId}/applyMembership`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        membership: membershipId,
      }),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useApplyInvoiceMembershipDiscount = (
  invoiceId: string,
  type: string,
  itemId: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (membershipId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return applyInvoiceMembershipDiscount(
        invoiceId,
        type,
        itemId,
        membershipId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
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

const applyInvoiceDiscount = async (
  invoiceId: string,
  type: string,
  itemId: string,
  discountId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/${type}/${itemId}/applyDiscount`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        discount: discountId,
      }),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useApplyInvoiceDiscount = (
  invoiceId: string,
  type: string,
  itemId: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (discountId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return applyInvoiceDiscount(
        invoiceId,
        type,
        itemId,
        discountId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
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

const applyInvoiceDailyDiscount = async (
  invoiceId: string,
  type: string,
  itemId: string,
  discountId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/${type}/${itemId}/applyDailydeal`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        dailydeal: discountId,
      }),
    }
  );
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useApplyInvoiceDailyDiscount = (
  invoiceId: string,
  type: string,
  itemId: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (discountId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return applyInvoiceDailyDiscount(
        invoiceId,
        type,
        itemId,
        discountId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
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

const applyInvoiceNote = async (
  invoiceId: string,
  note: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/updateNote`, {
    method: 'PATCH',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      note: note,
    }),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useApplyInvoiceNote = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (note: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return applyInvoiceNote(invoiceId, note, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
        setAlert({
          open: true,
          message: 'Invoice Note successfully updated.',
          severity: 'success',
        });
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

const fetchInvoices = async (filter: any, token: string) => {
  const response = await fetch(`${BASE_URL}/invoices`, {
    method: 'POST',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(filter),
  });
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useGetInvoices = (filter: any) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  return useQuery(
    ['allInvoices', filter],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchInvoices(filter, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
    }
  );
};
export interface ErrorResponse {
  error: string;
}
const applyInvoiceRefund = async (
  invoiceId: string,
  refund: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/refund`, {
    method: 'POST',
    headers: {
      token: token,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(refund),
  });
  if (!response.ok) {
    const errorResponse: ErrorResponse = await response.json(); // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useApplyInvoiceRefund = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (refund: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return applyInvoiceRefund(invoiceId, refund, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
        queryClient.refetchQueries('allInvoices');
        setAlert({
          open: true,
          message: 'Invoice Refund successfully updated.',
          severity: 'success',
        });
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
