export interface IService {
  name: string;
  id: string;
}
export interface IOption {
  name: string;
  id: string;
  services: IService[];
}
