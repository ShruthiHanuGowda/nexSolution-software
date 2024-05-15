interface IService {
  name: string;
  id: string;
}

export type ServiceMember = {
  id: string;
  serviceGroups: IService[];
  addActivated: boolean;
  qty: number | null;
  groupPrice: number | null;
};
