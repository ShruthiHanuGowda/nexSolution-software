export type TBusinessDetails = {
  name: string;
  country: string;
  email: string;
  currencyType: string;
  website?: string;
  id: string;
};

export type TBranch = {
  id: string;
  isActive: boolean;
  address: string;
  email: string;
  phone: string;
  serviceTax: number;
  productTax: number;
};
