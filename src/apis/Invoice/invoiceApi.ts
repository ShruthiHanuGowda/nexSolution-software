import { loginResponseAtom } from 'apis/Login/AuthApi';
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { selectedBranchIdAtom } from 'store/jotai/branch';

import { BASE_URL } from '@flyksoft/helpers/constants';
import { autoPrintInvoiceIdAtom } from '@flyksoft/modules/Components/AutoPrint';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { finalCheckoutAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/FinalCheckoutDrawer';
import { paymentDrawerAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/PaymentDrawer';
import { useGetReceiptOptions } from 'apis/settings/receipt/receiptApi';

export interface GetInvoiceDetailsResponse {
  addedBy: {
    createdAt: string;
    firstName: string;
    lastName: string;
    [property: string]: any;
  };
  cash: number;
  creditCard: number;
  currencyType: string;
  customer?: {
    balance: number;
    email?: string;
    firstName: string;
    id: string;
    image?: string;
    lastName: string;
    phone: {
      number?: string;
      prefix?: string;
      [property: string]: any;
    };
    [property: string]: any;
  };
  employee: {
    firstName: string;
    id: string;
    lastName: string;
    [property: string]: any;
  };
  giftCard: {
    balance: number;
    id: string;
    [property: string]: any;
  };
  giftCertificates: {
    customer?: {
      firstName?: string;
      id?: string;
      lastName?: string;
      [property: string]: any;
    };
    id?: string;
    isNewGiftCard?: boolean;
    price?: number;
    value?: number;
    [property: string]: any;
  }[];
  grandTotal: string;
  id: string;
  invoiceNumber?: number;
  isPaid: boolean;
  memberships: {
    actualPrice?: number;
    autoRenew?: boolean;
    discount?: string;
    discountedPrice?: number;
    employee?: {
      firstName?: string;
      id?: string;
      lastName?: string;
      [property: string]: any;
    };
    id?: string;
    membership?: {
      id?: string;
      name?: string;
      [property: string]: any;
    };
    price?: number;
    quantity?: number;
    vat?: number;
    vatAmount?: string;
    [property: string]: any;
  }[];
  note?: string;
  packages: {
    actualPrice?: number;
    discount?: string;
    discountedPrice?: number;
    employee?: {
      firstName?: string;
      id?: string;
      lastName?: string;
      [property: string]: any;
    };
    id?: string;
    package?: {
      id?: string;
      name?: string;
      [property: string]: any;
    };
    price?: number;
    quantity?: number;
    vat?: number;
    vatAmount?: string;
    [property: string]: any;
  }[];
  payemntMethodsButtons?: string[];
  paymentHistory: {
    amount: number;
    date: string;
    description?: string;
    method: string;
    [property: string]: any;
  }[];
  paymentMethods?: {
    amount: number;
    method: string;
    [property: string]: any;
  }[];
  products: {
    actualPrice?: number;
    dailydeal?: {
      discount?: number;
      discountAmount?: number;
      id?: string;
      initialVisit?: number;
      itemName?: string;
      name?: string;
      visit?: number;
      [property: string]: any;
    }[];
    discount?: string;
    discountD?: {
      discount?: number;
      discountAmount?: number;
      id?: string;
      initialVisit?: number;
      itemName?: string;
      name?: string;
      visit?: number;
      [property: string]: any;
    }[];
    discountedPrice?: number;
    employee?: {
      firstName?: string;
      id?: string;
      lastName?: string;
      [property: string]: any;
    };
    isMembershipDiscount?: boolean;
    membership?: {
      id?: string;
      initialVisit?: number;
      itemName?: string;
      name?: string;
      price?: number;
      visit?: number;
      [property: string]: any;
    }[];
    package?: {
      id?: string;
      initialVisit?: number;
      itemName?: string;
      name?: string;
      price?: number;
      visit?: number;
      [property: string]: any;
    }[];
    price?: number;
    product?: {
      id?: string;
      name?: string;
      [property: string]: any;
    };
    quantity?: number;
    redemption?: {
      discount?: string;
      discountType?:
      | 'dailydeal'
      | 'discountD'
      | 'membership'
      | 'package'
      | 'usePoints';
      name?: string;
      [property: string]: any;
    };
    vat?: number;
    vatAmount?: string;
    [property: string]: any;
  }[];
  services: {
    actualPrice?: number;
    advancePrice?: number;
    customizations?: {
      id?: string;
      max?: number;
      min?: number;
      options?: {
        duration?: number;
        id?: string;
        name?: string;
        price?: number;
        [property: string]: any;
      }[];
      required?: boolean;
      selectedOptions?: {
        duration?: number;
        id?: string;
        name?: string;
        price?: number;
        [property: string]: any;
      }[];
      showIconOnCalendar?: boolean;
      [property: string]: any;
    }[];
    dailydeal?: {
      discount?: number;
      discountAmount?: number;
      id?: string;
      initialVisit?: number;
      itemName?: string;
      name?: string;
      visit?: number;
      [property: string]: any;
    }[];
    discount?: string;
    discountD?: {
      discount?: number;
      discountAmount?: number;
      id?: string;
      initialVisit?: number;
      itemName?: string;
      name?: string;
      visit?: number;
      [property: string]: any;
    }[];
    discountedPrice?: number;
    employee?: {
      firstName?: string;
      id?: string;
      lastName?: string;
      [property: string]: any;
    };
    id?: string;
    isMembershipDiscount?: boolean;
    membership?: {
      id?: string;
      initialVisit?: number;
      itemName?: string;
      name?: string;
      price?: number;
      visit?: number;
      [property: string]: any;
    }[];
    pacakge?: {
      id?: string;
      initialVisit?: number;
      itemName?: string;
      name?: string;
      price?: number;
      visit?: number;
      [property: string]: any;
    }[];
    price?: number;
    quantity?: number;
    redemption?: {
      discount?: string;
      discountType?:
      | 'dailydeal'
      | 'discountD'
      | 'membership'
      | 'package'
      | 'usePoints';
      name?: string;
      [property: string]: any;
    };
    service?: {
      id?: string;
      name?: string;
      [property: string]: any;
    };
    tip?: number;
    usePoints?: {
      id?: string;
      points?: number;
      [property: string]: any;
    };
    vat?: number;
    vatAmount?: string;
    [property: string]: any;
  }[];
  status: 'Close' | 'Open' | 'Void';
  subTotal: number;
  tip: {
    amount: number;
    percent: number;
    [property: string]: any;
  };
  tipTotal: number;
  updatedBy?: {
    firstName: string;
    lastName: string;
    updatedAt: string;
    [property: string]: any;
  };
  usePointsDiscounts: {
    discount: number;
    points: number;
    [property: string]: any;
  }[];
  vatTotal: number;
  [property: string]: any;
}

const fetchInvoiceDetail = async (
  branchId: string,
  id: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${id}/details`, {
    headers: {
      token: token,
      branchId,
    },
  });
  if (!response.ok) {
    const json = (await response.json()) as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<GetInvoiceDetailsResponse>;
};

export const useGetInvoiceDetail = (id?: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['invoiceDetail', id, branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchInvoiceDetail(branchId!, id!, loginResponse?.accessToken);
    },
    {
      enabled: !!id && !!loginResponse?.accessToken,
    }
  );
};

const updateInvoiceCustomer = async (
  branchId: string,
  invoiceId: string,
  customer: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/customer`, {
    method: 'PATCH',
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

export const useUpdateInvoiceCustomer = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (customer: any) => {
      if (!loginResponse?.accessToken || !invoiceId) {
        throw new Error('Access token is not available');
      }
      return updateInvoiceCustomer(
        branchId!,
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
  branchId: string,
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
        branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (price: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateInvoicePriceItem(
        branchId!,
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
  branchId: string,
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
        branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (itemId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return deleteInvoiceItem(
        branchId!,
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
  branchId: string,
  invoiceId: string,
  serviceID: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/addService`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (serviceID: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return addInvoiceService(
        branchId!,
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
  branchId: string,
  invoiceId: string,
  productId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/addProduct`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (productId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return addInvoiceProduct(
        branchId!,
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
  branchId: string,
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
        branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (price: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return updateInvoiceProductPriceItem(
        branchId!,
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
  branchId: string,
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
        branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (membershipId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return addInvoiceMembership(
        branchId!,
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
  branchId: string,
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
        branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (employeeId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return changeInvoiceEmployee(
        branchId!,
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

export interface GetInvoiceTipButtonsAndPaymentMethodsResponse {
  payemntMethods: string[];
  [property: string]: any;
}
const fetchPayInformation = async (branchId: string, token: string) => {
  const response = await fetch(`${BASE_URL}/invoice/payInformation`, {
    headers: {
      token: token,
      branchId,
    },
  });
  if (!response.ok) {
    const json = (await response.json()) as ErrorResponse;
    throw new Error('Network response was not ok');
  }
  return response.json() as Promise<GetInvoiceTipButtonsAndPaymentMethodsResponse>;
};

export const useGetPayInformation = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['payInformation', branchId],

    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchPayInformation(branchId!, loginResponse?.accessToken);
    },
    {
      enabled: !!loginResponse?.accessToken,
      staleTime: 0,
      cacheTime: 0,
    }
  );
};

const updateInvoicePay = async (
  branchId: string,
  invoiceId: string,
  payInfo: any,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/pay`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payInfo),
  });
  if (!response.ok) {
    const errorResponse = (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const usePostInvoicePay = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const { data: receiptOptions } = useGetReceiptOptions();
  const queryClient = useQueryClient();
  const [paymentDrawer, setPaymentDrawer] = useAtom(paymentDrawerAtom);
  const setFinalCheckout = useSetAtom(finalCheckoutAtom);
  const setInvoiceId = useSetAtom(autoPrintInvoiceIdAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (payInfo: any) => {
      if (!loginResponse?.accessToken || !invoiceId) {
        throw new Error('Access token is not available');
      }
      return updateInvoicePay(
        branchId!,
        invoiceId,
        payInfo,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        setFinalCheckout(paymentDrawer);
        setPaymentDrawer('');
        queryClient.invalidateQueries('invoiceDetail');
        queryClient.refetchQueries('appointments');
        queryClient.invalidateQueries('appointmentDetails');
        queryClient.invalidateQueries('allInvoices');
        queryClient.invalidateQueries('memberships');
        queryClient.invalidateQueries('customerPackages');
        queryClient.invalidateQueries('customerCards');
        if (receiptOptions?.enableAutoPrint) {
          setInvoiceId(invoiceId);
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

const addInvoicePackage = async (
  branchId: string,
  invoiceId: string,
  packageId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/addPackage`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (packageId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return addInvoicePackage(
        branchId!,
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

const createInvoice = async (branchId: string, token: string) => {
  const response = await fetch(`${BASE_URL}/invoice`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) {
    const json = (await response.json()) as ErrorResponse;
    throw new Error(json?.error ?? 'Network response was not ok');
  }
  return response.json() as Promise<{ id: string }>;
};

export const useCreateInvoice = () => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return createInvoice(branchId!, loginResponse?.accessToken);
    },
    {
      onSuccess: () => { },
    }
  );
};

const applyInvoicePackageDiscount = async (
  branchId: string,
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
        branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (packageId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return applyInvoicePackageDiscount(
        branchId!,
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
  branchId: string,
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
        branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return clearInvoiceDiscount(
        branchId!,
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
  branchId: string,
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
        branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (membershipId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return applyInvoiceMembershipDiscount(
        branchId!,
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
  branchId: string,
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
        branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        discount: discountId,
      }),
    }
  );
  if (!response.ok) {
    const errorResponse = (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (discountId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return applyInvoiceDiscount(
        branchId!,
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
  branchId: string,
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
        branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        dailydeal: discountId,
      }),
    }
  );
  if (!response.ok) {
    const errorResponse = (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (discountId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return applyInvoiceDailyDiscount(
        branchId!,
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
  branchId: string,
  invoiceId: string,
  note: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/updateNote`, {
    method: 'PATCH',
    headers: {
      token: token,
      branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (note: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return applyInvoiceNote(
        branchId!,
        invoiceId,
        note,
        loginResponse?.accessToken
      );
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

const fetchInvoices = async (branchId: string, filter: any, token: string) => {
  const response = await fetch(`${BASE_URL}/invoices`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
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
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useQuery(
    ['allInvoices', filter, branchId],
    () => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return fetchInvoices(branchId!, filter, loginResponse?.accessToken);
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
  branchId: string,
  invoiceId: string,
  refund: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/refund`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(refund),
  });
  if (!response.ok) {
    const errorResponse = (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useApplyInvoiceRefund = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (refund: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return applyInvoiceRefund(
        branchId!,
        invoiceId,
        refund,
        loginResponse?.accessToken
      );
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

const applyInvoiceUsePointService = async (
  branchId: string,
  invoiceId: string,
  itemId: string,
  pointId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/service/${itemId}/applyPoint`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        usePoint: pointId,
      }),
    }
  );
  if (!response.ok) {
    const errorResponse = (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useApplyInvoiceUsePointService = (
  invoiceId: string,
  itemId: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (pointId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return applyInvoiceUsePointService(
        branchId!,
        invoiceId,
        itemId,
        pointId,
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

const addInvoiceServiceTip = async (
  branchId: string,
  invoiceId: string,
  itemId: string,
  tip: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/service/${itemId}/changeTip`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        tip: tip,
      }),
    }
  );
  if (!response.ok) {
    const errorResponse = (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useAddInvoiceServiceTip = (invoiceId: string, itemId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (tip: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return addInvoiceServiceTip(
        branchId!,
        invoiceId,
        itemId,
        tip,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
        setAlert({
          open: true,
          message: 'Invoice Tip updated',
          severity: 'success',
        });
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
};

const addGiftCardToInvoice = async (
  branchId: string,
  invoiceId: string,
  giftId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/addGiftCertificate`,
    {
      method: 'POST',
      headers: {
        token: token,
        branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        code: giftId,
      }),
    }
  );
  if (!response.ok) {
    const errorResponse = (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useAddGiftCardToInvoice = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (giftId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return addGiftCardToInvoice(
        branchId!,
        invoiceId,
        giftId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.refetchQueries('invoiceDetail');
        setAlert({
          open: true,
          message: 'Gift card created',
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

const changeInvoiceGiftValuePrice = async (
  branchId: string,
  invoiceId: string,
  giftId: string,
  priceValue: any,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/giftCertificate/${giftId}/changePriceAndValue`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(priceValue),
    }
  );
  if (!response.ok) {
    const errorResponse = (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useChangeInvoiceGiftValuePrice = (
  invoiceId: string,
  giftId: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (priceValue: any) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return changeInvoiceGiftValuePrice(
        branchId!,
        invoiceId,
        giftId,
        priceValue,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('invoiceDetail');
        setAlert({
          open: true,
          message: 'Gift card updated',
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

const changeInvoiceGiftCustomer = async (
  branchId: string,
  invoiceId: string,
  giftId: string,
  customerId: string,
  token: string
) => {
  const response = await fetch(
    `${BASE_URL}/invoice/${invoiceId}/giftCertificate/${giftId}/changeCustomer`,
    {
      method: 'PATCH',
      headers: {
        token: token,
        branchId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        customer: customerId,
      }),
    }
  );
  if (!response.ok) {
    const errorResponse = (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useChangeInvoiceGiftCustomer = (
  invoiceId: string,
  giftId: string
) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (customerId: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return changeInvoiceGiftCustomer(
        branchId!,
        invoiceId,
        giftId,
        customerId,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('invoiceDetail');
        setAlert({
          open: true,
          message: 'Gift card customer updated',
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

const sendSelfInvoice = async (
  branchId: string,
  invoiceId: string,
  phone: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/paymentLink`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      phone: phone,
    }),
  });
  if (!response.ok) {
    const errorResponse = (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useSendInvoice = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);

  return useMutation(
    (phone: string) => {
      if (!loginResponse?.accessToken) {
        throw new Error('Access token is not available');
      }
      return sendSelfInvoice(
        branchId!,
        invoiceId,
        phone,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('invoiceDetail');
        queryClient.invalidateQueries('appointments');
        setAlert({
          open: true,
          message: 'Self checkout sent successfully',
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

const makeInvoiceOpen = async (
  branchId: string,
  invoiceId: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/open`, {
    method: 'PATCH',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) {
    const errorResponse = (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useUpdateInvoiceOpen = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const queryClient = useQueryClient();
  const branchId = useAtomValue(selectedBranchIdAtom);
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    () => {
      if (!loginResponse?.accessToken || !invoiceId) {
        throw new Error('Access token is not available');
      }
      return makeInvoiceOpen(branchId!, invoiceId, loginResponse?.accessToken);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('invoiceDetail');
        queryClient.invalidateQueries('appointments');
        queryClient.invalidateQueries('allInvoices');

        setAlert({
          open: true,
          message: 'Invoice Status successfully Opened.',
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

const sendInvoiceReceipt = async (
  branchId: string,
  invoiceId: string,
  email: string,
  token: string
) => {
  const response = await fetch(`${BASE_URL}/invoice/${invoiceId}/send`, {
    method: 'POST',
    headers: {
      token: token,
      branchId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: email,
    }),
  });
  if (!response.ok) {
    const errorResponse = (await response.json()) as ErrorResponse; // Parse the JSON body of the response
    throw new Error(errorResponse.error); // Throw the error message from the server
  }
  return response.json();
};

export const useSendInvoiceReceipt = (invoiceId: string) => {
  const loginResponse = useAtomValue(loginResponseAtom);
  const branchId = useAtomValue(selectedBranchIdAtom);
  const setAlert = useSetAtom(alertAtom);

  return useMutation(
    (email: string) => {
      if (!loginResponse?.accessToken || !invoiceId) {
        throw new Error('Access token is not available');
      }
      return sendInvoiceReceipt(
        branchId!,
        invoiceId,
        email,
        loginResponse?.accessToken
      );
    },
    {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Invoice Receipt Successfully Send.',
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
