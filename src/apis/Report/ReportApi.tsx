import { BASE_URL } from '@flyksoft/helpers/constants';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import axios, { isAxiosError } from 'axios';
import { useSetAtom } from 'jotai';
import { useMutation, useQueryClient } from 'react-query';
import { TBranchUpload } from 'types/business';

export const useAddBranch = () => {
  const queryClient = useQueryClient();
  const setAlert = useSetAtom(alertAtom);
  const { mutateAsync: addBranch, isLoading } = useMutation({
    mutationFn: (branch: Omit<TBranchUpload, 'id'>) =>
      axios.post(`${BASE_URL}/branch`, branch),
    onSuccess: () => {
      queryClient.refetchQueries(['branches']);
    },
    onError: (e) => {
      if (isAxiosError(e)) {
        setAlert({
          open: true,
          message: e.response?.data?.error,
          severity: 'error',
        });
      }
    },
  });

  return {
    addBranch,
    isLoading,
  };
};

export interface purchaseReportRequest {
  startDate: string,
  endDate?: string | null,
}

export interface employeeSalesReportApiRequest {
  startDate: string,
  endDate?: string | null,
  employees: string[],
  includeInactiveEmployees: boolean
  export?: boolean
  refetchOnWindowFocus: boolean,
  staleTime: number
}

export interface employeeSalesReportApiResponse {
  employees: {
    total: number;
    date: string;
    id: string,
    name: string,
    serviceCount: number,
    serviceSales: string,
    productCount: number,
    productSales: string
    // total: string
  }[],
  currencyType: string,
  products: {
    date: string,
    customer: string,
    quantity: number,
    product: string,
    amount: number
  }[],
  services: {
    date: string,
    customer: string,
    category: number,
    service: string,
    amount: number
  }[],
}

export interface membershipSalesReportRequest {
  startDate: string,
  endDate?: string,
  // export?: boolean
}

export interface membershipSalesReportResponse {
  results: {
    purchaseDate: string,
    memberhsip: string,
    customer: string,
    expiresOn: string,
    price: number,
    visits: number,
    currencyType: string
  }[],
}


export interface salesReportApiRequest {
  startDate: string,
  endDate?: string | null,
  employees: string[],
  includeInactiveEmployees: boolean
  export?: boolean
  refetchOnWindowFocus: boolean,
  staleTime: number
}

export interface lostCustomerReportApiRequest {
  lastDays: number,
}

export interface lostCustomerReportApiResponse {
  results: any;
  name: string,
  phone: string,
  email: string,
  lastVisit: string
}

export interface salesReportApiResponse {
  employees: {
    id: string,
    name: string,
    serviceCount: number,
    serviceSales: string,
    productCount: number,
    productSales: string
    total: string
  }[],
  tipTotal: string,
  subTotal: number,
  grandTotal: number,
  vatTotal: number,
  currencyType: string,
  cash: number,
  creditCard: number,
  giftRedemption: number,
  productSales: number,
  serviceSales: number,
  membershipSales: number,
  packageSales: number,
  giftCardSales: number,
  pointsDiscount: number,
  membershipDiscount: number,
  totalDiscount: number,
  dailydealDiscount: number,
  packageDiscount: number,
  paymentTotal: string,
  paymentMethods: { amount: string, method: string }[]

}



export const employeeSalesReportApi = async (query: employeeSalesReportApiRequest, branchId: string): Promise<employeeSalesReportApiResponse> => {
  console.log("filtered date", query)

  const response = await axios.post(`${BASE_URL}/employeeSalesReport`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    // export: query.export && false
  }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}
// export const membershipSalesReportAPI = async (query: membershipSalesReportRequest): Promise<membershipSalesReportResponse> => {
//   const response = await axios.get(`${BASE_URL}/membershipSalesReport`, { params: query })
//   if (response.status !== 200) {
//     throw new Error(response.statusText)
//   }
//   return response.data
// }

export const salesReportApi = async (query: salesReportApiRequest, branchId: string): Promise<salesReportApiResponse> => {
  const response = await axios.post(`${BASE_URL}/salesReport`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    export: query.export && false
  }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const LostCustomerReportApi = async (query: lostCustomerReportApiRequest, branchId: string): Promise<lostCustomerReportApiResponse> => {
  const response = await axios.post(`${BASE_URL}/lostCustomerReport`, {
    ...query, lastDays: (query.lastDays),
  }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}


export const salesReportDownloadApi = async (query: salesReportApiRequest, branchId: string): Promise<
  {
    file: string
  }> => {
  const response = await axios.post(`${BASE_URL}/salesReport/export`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    export: true
  },
    {
      headers: {
        branchId
      }
    }
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const refundReportDownloadApi = async (query: purchaseReportRequest, branchId: string): Promise<
  {
    file: string
  }> => {
  const response = await axios.post(`${BASE_URL}/refundReport/export`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    export: true
  }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}


export const membershipReportDownloadApi = async (query: purchaseReportRequest, branchId: string): Promise<
  {
    file: string
  }> => {
  const response = await axios.post(`${BASE_URL}/membershipSalesReport/export`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    export: true
  },
    {
      headers: {
        branchId
      }
    }
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}


export const giftcardReportDownloadApi = async (query: giftCardSalesReportRequest, branchId: string): Promise<
  {
    file: string
  }> => {
  const response = await axios.get(`${BASE_URL}/export/giftcards`, {
    params: {
      ...query,
      startDate: query.startDate,
      endDate: query.endDate || null,
      export: true
    },
    headers: {
      branchId
    }
  },
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const DayOffReportDownloadApi = async (query: purchaseReportRequest, branchId: string): Promise<
  {
    file: string
  }> => {
  const response = await axios.post(`${BASE_URL}/dayoffReport/export`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    export: true
  }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const appointmentReportDownloadApi = async (query: purchaseReportRequest, branchId: string): Promise<
  {
    file: string
  }> => {
  const response = await axios.post(`${BASE_URL}/appointmentCancellationReport/export`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    export: true
  }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}


export const cashflowReportDownloadApi = async (query: purchaseReportRequest, branchId: string): Promise<
  {
    file: string
  }> => {
  const response = await axios.post(`${BASE_URL}/cashFlowReport/export`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    export: true
  }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const itemPurchaseReportDownloadApi = async (query: purchaseReportRequest, branchId: string): Promise<
  {
    file: string
  }> => {
  const response = await axios.post(`${BASE_URL}/itemPurchaseDetailDateRange/export`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    export: true
  }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const stockValueReportDownloadApi = async (query: purchaseReportRequest, branchId: string): Promise<
  {
    file: string
  }> => {
  const response = await axios.post(`${BASE_URL}/stockValueReport/export`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    export: true
  }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const purchaseDetailReportDownloadApi = async (query: purchaseReportRequest, branchId: string): Promise<
  {
    file: string
  }> => {
  const response = await axios.post(`${BASE_URL}/purchaseDetailDateRange/export`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    export: true
  }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const EmployeeReportDownloadApi = async (query: employeeSalesReportApiRequest, branchId: string): Promise<
  {
    file: string
  }> => {
  const response = await axios.post(`${BASE_URL}/employeeSalesReport/export`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    export: true
  },
    {
      headers: {
        branchId
      }
    }
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}


export const paymentSummaryReportDownloadApi = async (query: purchaseReportRequest): Promise<
  {
    file: string
  }> => {
  const response = await axios.post(`${BASE_URL}/paymentSummaryReport/export`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    export: true
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const packagesaleReportDownloadApi = async (query: purchaseReportRequest, branchId: string): Promise<
  {
    file: string
  }> => {
  const response = await axios.post(`${BASE_URL}/packageSalesReport/export`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    export: true
  }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const membershipCancelDownloadApi = async (query: purchaseReportRequest, branchId: string): Promise<
  {
    file: string
  }> => {
  const response = await axios.post(`${BASE_URL}/membershipCancellationReport/export`, {
    ...query, startDate: (query.startDate),
    endDate: query.endDate ? (query.endDate) : null,
    export: true
  }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export interface serviceSalesReportRequest {
  startDate: string,
  endDate?: string,
  export?: boolean

}

export interface serviceSalesReportResponse {
  results: {
    code: string,
    customer: string,
    service: string,
    date: string,
    time: string,
    amount: number
  }[],
  total: number,
  currencyType: string,
  cash: number,
  creditcard: number,
  giftRedemption: number
}

export interface giftCardSalesReportRequest {
  startDate: string,
  endDate?: string,
  // export?: boolean
}

export interface giftCardSalesReportResponse {
  results: {
    customer: {
      firstName: string,
      lastName: string,
      id: string
    },
    purchaseBy: {
      firstName: string,
      lastName: string,
      id: string
    },
    code: string,
    balance: number,
    purchaseDate: string,
    price: number
  }[],
}

export const serviceSalesReportApi = async (query: serviceSalesReportRequest, branchId: string): Promise<serviceSalesReportResponse> => {
  const response = await axios.post(`${BASE_URL}/serviceSalesReport`, query, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const giftCardSalesReportAPI = async (query: giftCardSalesReportRequest, branchId: string): Promise<giftCardSalesReportResponse> => {
  const response = await axios.get(`${BASE_URL}/giftcards`, {
    params: query,
    headers: {
      branchId
    }
  })
  if (response.status !== 200) {
    throw new Error(response.statusText)
  }
  return response.data
}

export const serviceSalesReportDownloadApi = async (query: serviceSalesReportRequest, branchId: string): Promise<{ file: string }> => {
  const response = await axios.post(`${BASE_URL}/serviceSalesReport/export`, { ...query, export: true },
    {
      headers: {
        branchId
      }
    }
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

// export const giftCardReportDownloadApi = async (query: giftCardSalesReportRequest): Promise<{ file: string }> => {
//   const response = await axios.post(`${BASE_URL}/serviceSalesReport/export`, { ...query, export: true });
//   if (response.status !== 200) {
//     throw new Error(response.statusText);
//   }
//   return response.data;
// }


export interface productSalesReportRequest {
  startDate: string,
  endDate?: string,
  export?: boolean

}

export interface productSalesReportResponse {
  results: {
    barcode: string,
    customer: string,
    product: string,
    date: string,
    brand: string,
    quantity: number,
    amount: number
  }[],
  total: number,
  currencyType: string
}

export const productSalesReportApi = async (query: productSalesReportRequest, branchId: string): Promise<productSalesReportResponse> => {
  const response = await axios.post(`${BASE_URL}/productSalesReport`, query, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const productSalesReportDownloadApi = async (query: productSalesReportRequest, branchId: string): Promise<{ file: string }> => {
  const response = await axios.post(`${BASE_URL}/productSalesReport/export`, { ...query, export: true }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}


export interface productInventoryReportRequest {
  date: string
  export?: boolean
}

export interface productInventoryReportResponse {
  results: {
    category: string,
    stock: number,
    costValue: number,
    retailValue: number,
    products: {
      product: string,
      stock: number,
      costValue: number,
      retailValue: number
    }[]
  }[]
}

export interface purchaseDetailsReportResponse {
  results: {
    [x: string]: any;
    number: string,
    date: string,
    vendorName: string,
    totalPurchase: number,
    totalVat: number,
    total: number,
  }
}

export interface PackageReportResponse {
  results: {
    [x: string]: any;
    purchaseDate: string,
    package: string,
    customer: string,
    expiresOn: number,
    price: number,
    visits: number,
    status: string,
    currencyType: string
  }
}

export interface dayOffReportResponse {
  results: {
    [x: string]: any;
    day: string,
    employee: string,
    customer: string,
    reason: number,
  }
}

export interface membershipCancelReportResponse {
  results: {
    purchaseDate: string,
    memberhsip: string,
    customer: string,
    canceledAt: string,
    phone: string,
    email: string
  }
}

export interface paymentReportResponse {
  results: {
    [x: string]: any;
    name: string,
    count: number,
    amount: number,
  }
}

export interface refundReportResponse {
  results: {
    [x: string]: any;
    date: string,
    name: string,
    quantity: number,
    customer: string,
    employee: string,
    amountPaid: number,
    refund: number
  }
}

export interface membershipReportResponse {
  results: {
    purchaseDate: string,
    memberhsip: string,
    customer: string,
    expiresOn: string,
    price: number,
    visits: number,
    currencyType: string
  }
}

export interface cashflowReportResponse {
  results: {
    [x: string]: any;
    name: string,
    income: number,
    tip: number,
    net: number,
  }
}


export interface appointmentReportResponse {
  results: {
    [x: string]: any;
    date: string,
    customer: string,
    customerPhone: string,
    employees: string[],
    type: string,
    canceledOn: string,
    nextAppontment: string
  }
}

export interface stockValueReportResponse {
  results: {
    [x: string]: any;
    barcode: string,
    name: string,
    closingStock: number,
    purchasedUnitPrice: number,
    totalPurchasePrice: number,
  }
}

export interface itemPurchaseReportResponse {
  results: {
    [x: string]: any;
    barcode: string,
    name: string,
    vendorName: string,
    category: string,
    brand: string,
    price: number,
    quantity: number,
    total: number
  }
}

export const itemPurchaseReportApi = async (query: purchaseReportRequest, branchId: string): Promise<itemPurchaseReportResponse> => {
  const response = await axios.post(`${BASE_URL}/itemPurchaseDetailDateRange`, query, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}


export const stockValueReportApi = async (query: purchaseReportRequest, branchId: string): Promise<stockValueReportResponse> => {
  console.log("stock api query", query)
  console.log("Request Body:", { query });
  const response = await axios.post(`${BASE_URL}/stockValueReport`, { query }, {
    headers: {
      branchId
    }
  });
  console.log("stock response data", response.data)
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const dayOffReportApi = async (query: purchaseReportRequest, branchId: string): Promise<dayOffReportResponse> => {
  const response = await axios.post(`${BASE_URL}/dayoffReport`, query, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const membershipCancelReportApi = async (query: purchaseReportRequest, branchId: string): Promise<membershipCancelReportResponse> => {
  const response = await axios.post(`${BASE_URL}/membershipCancellationReport`, query, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}


export const packageReportApi = async (query: purchaseReportRequest, branchId: string): Promise<PackageReportResponse> => {
  const response = await axios.post(`${BASE_URL}/packageSalesReport`, query, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const appointmentReportApi = async (query: purchaseReportRequest, branchId: string): Promise<appointmentReportResponse> => {
  const response = await axios.post(`${BASE_URL}/appointmentCancellationReport`, query,
    {
      headers: {
        branchId
      }
    }
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const cashflowReportApi = async (query: purchaseReportRequest, branchId: string): Promise<cashflowReportResponse> => {
  const response = await axios.post(`${BASE_URL}/cashFlowReport`, query, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const refundReportApi = async (query: purchaseReportRequest, branchId: string): Promise<refundReportResponse> => {
  const response = await axios.post(`${BASE_URL}/refundReport`, query,
    {
      headers: {
        branchId
      }
    }
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const membershipReportApi = async (query: purchaseReportRequest, branchId: string): Promise<membershipReportResponse> => {
  const response = await axios.post(`${BASE_URL}/membershipSalesReport`, query, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const paymentReportApi = async (query: purchaseReportRequest): Promise<paymentReportResponse> => {
  const response = await axios.post(`${BASE_URL}/paymentSummaryReport`, query);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}


export const purchaseDetailsReportApi = async (query: purchaseReportRequest, branchId: string): Promise<purchaseDetailsReportResponse> => {
  const response = await axios.post(`${BASE_URL}/purchaseDetailDateRange`, query, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const productInventoryReportApi = async (query: productInventoryReportRequest, branchId: string): Promise<productInventoryReportResponse> => {
  const response = await axios.post(`${BASE_URL}/productInventoryReport`, query,
    {
      headers: {
        branchId
      }
    }
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const productInventoryReportDownloadApi = async (query: productInventoryReportRequest, branchId: string): Promise<{ file: string }> => {
  const response = await axios.post(`${BASE_URL}/productInventoryReport/export`, { ...query, export: true }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export interface backbarReportRequest {
  startDate: string,
  endDate?: string,
  export?: boolean

}

export interface backbarReportResponse {
  currencyType: string,
  results: {
    barcode: string,
    productName: string,
    categoryName: number,
    brandName: string,
    quantity: number,
    businessCost: number,
    total: number
  }[]
}

export interface packageSummaryReportResponse {
  currencyType: string,
  results: {
    invoiceNumber: string,
    packageName: string,
    usedQuantity: number,
    value: number,
    salePrice: number
  }[]
}

export interface paymentDetailResponse {
  currencyType: string,
  results: {
    invoiceNumber: string,
    date: string,
    customer: string,
    amount: number,
    addedBy: string
  }[]
}

export interface saleForecastReportResponse {
  results: {
    weekDay: string,
    itemCount: number,
    withTax: number,
    noTax: number,
    maximumTax: number,
    minimumTax: number
  }[]
}

export interface GiftcardUsageResponse {
  results: {
    date: string,
    invoiceNumber: string,
    giftCard: number,
    customer: string,
    employee: number,
    amount: number,
  }[]
}

export const backbarReportApi = async (query: backbarReportRequest, branchId: string): Promise<backbarReportResponse> => {
  const response = await axios.post(`${BASE_URL}/backbarReport`, query, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const packageSummaryReportApi = async (query: backbarReportRequest, branchId: string): Promise<packageSummaryReportResponse> => {
  const response = await axios.post(`${BASE_URL}/packageSummeryReport`, query, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}


export const paymentDetailReportApi = async (query: backbarReportRequest, branchId: string): Promise<paymentDetailResponse> => {
  const response = await axios.post(`${BASE_URL}/paymentDetailsReport`, query, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const saleForecastReportApi = async (query: backbarReportRequest, branchId: string): Promise<saleForecastReportResponse> => {
  const response = await axios.post(`${BASE_URL}/salesForcastReport`, query, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const GiftcardUsageReportApi = async (query: backbarReportRequest, branchId: string): Promise<GiftcardUsageResponse> => {
  const response = await axios.post(`${BASE_URL}/giftcertificateUsage`, query, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const backbarReportDownloadApi = async (query: backbarReportRequest, branchId: string): Promise<{ file: string }> => {
  const response = await axios.post(`${BASE_URL}/backbarReport/export`, { ...query, export: true }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const packageSummaryReportDownloadApi = async (query: backbarReportRequest, branchId: string): Promise<{ file: string }> => {
  const response = await axios.post(`${BASE_URL}/packageSummeryReport/export`, { ...query, export: true }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const PaymentDetailReportDownloadApi = async (query: backbarReportRequest, branchId: string): Promise<{ file: string }> => {
  const response = await axios.post(`${BASE_URL}/paymentDetailsReport/export`, { ...query, export: true }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const saleForecastReportDownloadApi = async (query: backbarReportRequest, branchId: string): Promise<{ file: string }> => {
  const response = await axios.post(`${BASE_URL}/salesForcastReport/export`, { ...query, export: true }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export const GiftcardUsageDownloadApi = async (query: backbarReportRequest, branchId: string): Promise<{ file: string }> => {
  const response = await axios.post(`${BASE_URL}/giftcertificateUsage/export`, { ...query, export: true }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export interface salesReporstServiceRequest {
  startDate: string,
  endDate?: string | null,
  employees: string[],
  includeInactiveEmployees: boolean
  refetchOnWindowFocus: any
  staleTime: number
}
export const salesReportServiceApi = async (
  data: salesReporstServiceRequest,
  branchId: string
): Promise<{
  currencyType: string,
  total: string,
  results: {
    code: string,
    customer: string,
    name: string,
    date: string,
    time: string,
    price: string
  }[]
}> => {
  const response = await axios.post(`${BASE_URL}/salesReport/service`, { ...data },
    {
      headers: {
        branchId
      }
    }

  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  console.log("response.data", response.data)
  return response.data;
}



export const salesReportServiceExportApi = async (
  data: salesReporstServiceRequest,
  branchId: string
): Promise<{
  file: string
}> => {
  const response = await axios.post(`${BASE_URL}/salesReport/service/export`, { ...data }, {
    headers: {
      branchId
    }
  });

  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}



export const salesReportProductApi = async (
  data: salesReporstServiceRequest,
  branchId: string
): Promise<
  {
    currencyType: string,
    total: string,
    results: {
      barcode: string,
      customer: string,
      name: string,
      brand: string,
      quantity: number,
      price: string
    }[]
  }> => {
  const response = await axios.post(`${BASE_URL}/salesReport/product`, { ...data }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}



export const salesReportProductExportApi = async (
  data: salesReporstServiceRequest,
  branchId: string
): Promise<{
  file: string
}> => {
  const response = await axios.post(`${BASE_URL}/salesReport/product/export`, { ...data }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}



export const salesReportMembershipApi = async (
  data: salesReporstServiceRequest,
  branchId: string
): Promise<
  {
    currencyType: string,
    total: string,
    results: {
      name: string,
      customer: string,
      period: string,
      price: string
    }[]
  }> => {
  const response = await axios.post(`${BASE_URL}/salesReport/membership`, { ...data }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}



export const salesReportMembershipExportApi = async (
  data: salesReporstServiceRequest,
  branchId: string
): Promise<{
  file: string
}> => {
  const response = await axios.post(`${BASE_URL}/salesReport/membership/export`, { ...data }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}


export const salesReportPackageApi = async (
  data: salesReporstServiceRequest,
  branchId: string
): Promise<
  {
    currencyType: string,
    total: string,
    results: {
      name: string,
      customer: string,
      type: string,
      price: string
    }[]
  }> => {
  const response = await axios.post(`${BASE_URL}/salesReport/package`, { ...data }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}



export const salesReportPackageExportApi = async (
  data: salesReporstServiceRequest,
  branchId: string
): Promise<{
  file: string
}> => {
  const response = await axios.post(`${BASE_URL}/salesReport/package/export`, { ...data }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}


export const salesReportGiftcertificateApi = async (
  data: salesReporstServiceRequest,
  branchId: string
): Promise<
  {
    currencyType: string,
    total: string,
    results: {
      code: string,
      ownerCustomer: string,
      purchaseCustomer: string,
      value: string,
      price: string
    }[]
  }> => {
  const response = await axios.post(`${BASE_URL}/salesReport/giftcertificate`, { ...data },
    {
      headers: {
        branchId
      }
    }
  );
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}



export const salesReportGiftcertificateExportApi = async (
  data: salesReporstServiceRequest,
  branchId: string
): Promise<{
  file: string
}> => {
  const response = await axios.post(`${BASE_URL}/salesReport/giftcertificate/export`, { ...data }, {
    headers: {
      branchId
    }
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

