import { IOption } from "types/menuGroupTypes";

export interface ITier { 
    id: number;
    service? : IOption;
    menue?: boolean;
    points: number;
}

export interface IServicePoint { 
    service: string;
    points: number;
}

export interface IDiscount {
    discount: number;
    points: number;
}
 
export interface IPointSetting {
    description: string;
    enableUseForService: boolean;
    enableUseForDiscount: boolean;
    services: IServicePoint[],
    discounts: IDiscount[]
  }