export interface IService {
  name: string;
  id: string;
  price?: number;
  currencyType?: string;
}

export interface IProduct {
  category: string;
  id: string;
  currencyType: string;
  name: string;
  price: string;
  quantity: number;
  brand: string;
}

export interface IOption {
  name: string;
  id: string;
  services: IService[];
}
