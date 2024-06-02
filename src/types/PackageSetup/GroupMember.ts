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
  serviceGroups: IService[];
  productGroups: IProduct[];
  addServiceActivated: boolean;
  addProductActivated: boolean;
  qty: number | null;
  groupPrice: number | null;
};
