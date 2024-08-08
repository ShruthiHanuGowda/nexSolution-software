interface IService {
  name: string;
  id: string;
}

interface IProduct {
  name: string;
  id: string;
}

export type GroupMember = {
  id: string;
  services: IService[];
  products: IProduct[];
  addServiceActivated: boolean;
  addProductActivated: boolean;
  quantity: number | null;
  price?: number | null;
  discount?: string | null;
};
