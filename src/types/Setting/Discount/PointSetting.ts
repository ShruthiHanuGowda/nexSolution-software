import { IOption, IService } from "types/menuGroupTypes";
export interface ITier { 
    id: number;
    service? : IOption;
    menue?: boolean;
    points: number;
}

export interface IServicePoint { 
    service: IService;
    points: number;
    id: string;
    menue: boolean;
}

export interface IDiscountPoint {
    discount: number;
    points: number;
    id: string;
}
 
export interface IPointSetting {
    description: string;
    enableUseForService: boolean;
    enableUseForDiscount: boolean;
    services: IServicePoint[],
    discounts: IDiscountPoint[]
  }