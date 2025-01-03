import { IOption, IService } from "types/menuGroupTypes";
export interface ITier {
    id: number;
    service?: IOption;
    menue?: boolean;
    points: number;
}

interface CService extends IService {
    serviceID: string;
}
export interface IServicePoint {
    service: CService;
    points: number;
    id: string;
    menue: boolean;
}

export interface IDiscountPoint {
    discount: number;
    points: number;
    id: string;
}
export interface ILoyaltyPoint {
    billAmount: number;
    points: number;
    id: string;
}

export interface IPointSetting {
    description: string;
    enableUseForService: boolean;
    enableUseForDiscount: boolean;
    enableRewardAccordingBillAmount: boolean,
    loyaltyAccordingToBillAmounts: ILoyaltyPoint[],
    services: IServicePoint[],
    discounts: IDiscountPoint[]
}