import { IProduct, IService } from 'types/menuGroupTypes';

export interface IItemDiscount {
  discount: number;
  visit: number;
  services: string[];
  products: string[];
}

export interface IDiscount {
  name: string;
  description: string;
  startDate: string;
  startTime: string;
  expires: {
    isActive: boolean;
    date: string;
    time: string;
  };
  promotionalCode: {
    isActive: boolean;
    code: string;
  };
  totalNumberOfUse: {
    isActive: boolean;
    count: number;
  };
  minimumPurchaseAmount: {
    isActive: boolean;
    amount: number;
  };
  items: IItemDiscount[];
}

export interface IDiscountItemBase {
  id: number;
  visits: number;
  discounts: number;
}

export interface IDiscountItemService extends IDiscountItemBase {
  items: IService[];
}

export interface IDiscountItemProduct extends IDiscountItemBase {
  items: IProduct[];
}
