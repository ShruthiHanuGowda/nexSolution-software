import { useQuery } from 'react-query';

import { useAtomValue } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import {
  appointmentReportApi,
  appointmentReportResponse,
  backbarReportApi,
  backbarReportRequest,
  backbarReportResponse,
  cashflowReportApi,
  cashflowReportResponse,
  dayOffReportApi,
  dayOffReportResponse,
  employeeSalesReportApi,
  employeeSalesReportApiRequest,
  employeeSalesReportApiResponse,
  giftCardSalesReportAPI,
  giftCardSalesReportRequest,
  giftCardSalesReportResponse,
  GiftcardUsageReportApi,
  GiftcardUsageResponse,
  itemPurchaseReportApi,
  itemPurchaseReportResponse,
  LostCustomerReportApi,
  lostCustomerReportApiRequest,
  lostCustomerReportApiResponse,
  membershipCancelReportApi,
  membershipCancelReportResponse,
  membershipReportApi,
  membershipReportResponse,
  packageReportApi,
  PackageReportResponse,
  packageSummaryReportApi,
  packageSummaryReportResponse,
  paymentDetailReportApi,
  paymentDetailResponse,
  paymentReportApi,
  paymentReportResponse,
  productInventoryReportApi,
  productInventoryReportRequest,
  productInventoryReportResponse,
  productSalesReportApi,
  productSalesReportRequest,
  productSalesReportResponse,
  purchaseDetailsReportApi,
  purchaseDetailsReportResponse,
  purchaseReportRequest,
  refundReportApi,
  refundReportResponse,
  saleForecastReportApi,
  saleForecastReportResponse,
  salesReporstServiceRequest,
  salesReportApi,
  salesReportApiRequest,
  salesReportApiResponse,
  salesReportGiftcertificateApi,
  salesReportMembershipApi,
  salesReportPackageApi,
  salesReportProductApi,
  salesReportServiceApi,
  serviceSalesReportApi,
  serviceSalesReportRequest,
  serviceSalesReportResponse,
  stockValueReportApi,
  stockValueReportResponse
} from './ReportApi';

export const useEmployeeSalesReport = (data: employeeSalesReportApiRequest, options?: any) => {
  console.log("employee payload data", data)
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<employeeSalesReportApiResponse>(
    ['reports', 'salesReport', data, branchId],
    async () => await employeeSalesReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const useBackbarReport = (data: backbarReportRequest, options?: any) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<backbarReportResponse>(
    ['reports', 'BackbarRepor', data, branchId],
    async () => await backbarReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const usepackageSummaryReport = (data: backbarReportRequest, options?: any) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<packageSummaryReportResponse>(
    ['reports', 'packageSummaryReport', data, branchId],
    async () => await packageSummaryReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const usePaymentDetailReport = (data: backbarReportRequest, options?: any) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<paymentDetailResponse>(
    ['reports', 'paymentDetail', data, branchId],
    async () => await paymentDetailReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const useSaleForecastReport = (data: backbarReportRequest, options?: any) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<saleForecastReportResponse>(
    ['reports', 'saleForecastReport', data, branchId],
    async () => await saleForecastReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const useGiftcardUsageReport = (data: backbarReportRequest, options?: any) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<GiftcardUsageResponse>(
    ['reports', 'GiftcardUsageReport', data, branchId],
    async () => await GiftcardUsageReportApi(data, branchId ?? ''),
    options
  );
  return result;
};



export const itemPurchaseReport = (
  data: purchaseReportRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<itemPurchaseReportResponse>(
    ['reports', 'productInventoryReport', data, branchId],
    async () => await itemPurchaseReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const useStockValueReport = (
  data: purchaseReportRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<stockValueReportResponse>(
    ['reports', 'productInventoryReport', data, branchId],
    async () => await stockValueReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const useAppointmentReport = (
  data: purchaseReportRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  console.log("i am clicked", branchId)
  const result = useQuery<appointmentReportResponse>(
    ['reports', 'productInventoryReport', data, branchId],
    async () => await appointmentReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const useCashflowReport = (
  data: purchaseReportRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<cashflowReportResponse>(
    ['reports', 'productInventoryReport', data, branchId],
    async () => await cashflowReportApi(data, branchId ?? ''),
    options
  );
  return result;
};
export const useRefundReport = (
  data: purchaseReportRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<refundReportResponse>(
    ['reports', 'productInventoryReport', data, branchId],
    async () => await refundReportApi(data, branchId ?? ''),
    options
  );
  return result;
};
export const useMembershipReport = (
  data: purchaseReportRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<membershipReportResponse>(
    ['reports', 'productInventoryReport', data, branchId],
    async () => await membershipReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const usePaymentReport = (
  data: purchaseReportRequest,
  options?: any
) => {
  const result = useQuery<paymentReportResponse>(
    ['reports', 'productInventoryReport', data],
    async () => await paymentReportApi(data),
    options
  );
  return result;
};


export const useDayOffReport = (
  data: purchaseReportRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<dayOffReportResponse>(
    ['reports', 'productInventoryReport', data, branchId],
    async () => await dayOffReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const membershipCancelReport = (
  data: purchaseReportRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<membershipCancelReportResponse>(
    ['reports', 'productInventoryReport', data, branchId],
    async () => await membershipCancelReportApi(data, branchId ?? ''),
    options
  );
  return result;
};


export const usePackageReport = (
  data: purchaseReportRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<PackageReportResponse>(
    ['reports', 'productInventoryReport', data, branchId],
    async () => await packageReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const usePurchaseInventoryReport = (
  data: purchaseReportRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<purchaseDetailsReportResponse>(
    ['reports', 'productInventoryReport', data, branchId],
    async () => await purchaseDetailsReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const useProductInventoryReport = (
  data: productInventoryReportRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<productInventoryReportResponse>(
    ['reports', 'productInventoryReport', data, branchId],
    async () => await productInventoryReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const useproductSalesReport = (
  data: productSalesReportRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<productSalesReportResponse>(
    ['reports', 'productSalesReportApi', data, branchId],
    async () => await productSalesReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const useserviceSalesReport = (
  data: serviceSalesReportRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<serviceSalesReportResponse>(
    ['reports', 'serviceSalesReport', data, branchId],
    async () => await serviceSalesReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const useserviceGiftCard = (
  data: giftCardSalesReportRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<giftCardSalesReportResponse>(
    ['reports', 'giftcards', data, branchId],
    async () => await giftCardSalesReportAPI(data, branchId ?? ''),
    options
  );
  return result;
};


export const usesalesReport = (data: salesReportApiRequest, options?: any) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<salesReportApiResponse>(
    ['reports', 'salesReport', data, branchId],
    async () => await salesReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const useLostCustomerReport = (data: lostCustomerReportApiRequest, options?: any) => {
  console.log("sales payload data", data)
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<lostCustomerReportApiResponse>(
    ['reports', 'lostCustomerReport', data, branchId],
    async () => await LostCustomerReportApi(data, branchId ?? ''),
    options
  );
  return result;
};

export const usesalesReportService = (
  data: salesReporstServiceRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<{
    currencyType: string;
    total: string;
    results: {
      code: string;
      customer: string;
      name: string;
      date: string;
      time: string;
      price: string;
    }[];
  }>(
    ['reports', 'salesReport', 'Service', data, branchId],
    async () => await salesReportServiceApi({ ...data }, branchId ?? ''),
    options
  );
  return result;
};

export const usesalesReportProduct = (
  data: salesReporstServiceRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<{
    currencyType: string;
    total: string;
    results: {
      barcode: string;
      customer: string;
      name: string;
      brand: string;
      quantity: number;
      price: string;
    }[];
  }>(
    ['reports', 'salesReport', 'Product', data, branchId],
    async () => await salesReportProductApi({ ...data }, branchId ?? ''),
    options
  );
  return result;
};

export const usesalesReportMembership = (
  data: salesReporstServiceRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<{
    currencyType: string;
    total: string;
    results: {
      name: string;
      customer: string;
      period: string;
      price: string;
    }[];
  }>(
    ['reports', 'salesReport', 'membership', data, branchId],
    async () => await salesReportMembershipApi({ ...data }, branchId ?? ''),
    options
  );
  return result;
};

export const usesalesReportPackage = (
  data: salesReporstServiceRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<{
    currencyType: string;
    total: string;
    results: {
      name: string;
      customer: string;
      type: string;
      price: string;
    }[];
  }>(
    ['reports', 'salesReport', 'Package', data, branchId],
    async () => await salesReportPackageApi({ ...data }, branchId ?? ''),
    options
  );
  return result;
};

export const usesalesReportGiftcertificate = (
  data: salesReporstServiceRequest,
  options?: any
) => {
  const branchId = useAtomValue(selectedBranchIdAtom);
  const result = useQuery<{
    currencyType: string;
    total: string;
    results: {
      code: string;
      ownerCustomer: string;
      purchaseCustomer: string;
      value: string;
      price: string;
    }[];
  }>(
    ['reports', 'salesReport', 'Giftcertificate', data, branchId],
    async () => await salesReportGiftcertificateApi({ ...data }, branchId ?? ''),
    options
  );
  return result;
};
