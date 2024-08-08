import { GetMembershipDetailsResponse } from 'apis/settings/membershipApis';

export type TMembership = {
  id: string;
  branch: string;
  vat: string;
  period: 'monthly' | 'quaterly' | 'yearly';
  expireMonths: number;
  name: string;
  description: string;
  productDiscount: Discount;
  serviceDiscount: Discount;
  allowAutoRenew: boolean;
  enableSaleOnline: boolean;
  priceCustomization: number;
  items: TMembershipItem[];
  enableOnTopOfOtherDiscount: boolean;
  enableOnTopOfDailydeal: boolean;
  rewardPoints?: number;
};

export type TAddMembership = Omit<TMembership, 'items' | 'id'> & {
  items: TAddMembershipItem[];
  id?: string;
};

export type TMembershipItem = {
  id: string;
  quantity: number;
  discount: string;
  services: GetMembershipDetailsResponse['items'][0]['services'];
  products: GetMembershipDetailsResponse['items'][0]['products'];
};

export type TAddMembershipItem = Omit<TMembershipItem, 'services'> & {
  services: string[];
};

interface Discount {
  isActive: boolean;
  discount: number;
}

export const MEMBERSHIP_DEFAULT: TMembership = {
  id: '',
  branch: '',
  vat: '',
  period: 'monthly',
  expireMonths: 0,
  name: '',
  description: '',
  productDiscount: {
    isActive: false,
    discount: 0,
  },
  serviceDiscount: {
    isActive: false,
    discount: 0,
  },
  allowAutoRenew: false,
  enableSaleOnline: false,
  priceCustomization: 0,
  enableOnTopOfDailydeal: false,
  enableOnTopOfOtherDiscount: false,
  rewardPoints: 0,
  items: [] as any[],
};
