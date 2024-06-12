export interface IManualPackageDetail {
  customer: {
    firstName: string;
    lastName: string;
    customerSince: string;
    id: string;
  };
  vat: {
    amount: number;
    id: string;
  };
  name: string;
  expireMonths: number;
  initialPayments: {
    isActive: boolean;
    discount: number;
  };
  price: number;
  items: [];
  id: string;
  currencyType: string;
}
