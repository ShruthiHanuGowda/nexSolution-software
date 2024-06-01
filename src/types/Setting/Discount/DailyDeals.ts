export interface IDailyDeals {
  branch: string;
  name: string;
  description: string;
  startDate: string;
  startTime: string;
  expires: {
    isActive: boolean;
    date: string;
    time: string;
  };
  limitPerCustomer: {
    isActive: boolean;
    count: number;
  };
  totalNumberOfUse: {
    isActive: boolean;
    count: number;
  };
  newCustomerOnly: boolean;
  image: string;
  services: [
    {
      discount: number;
      visit: number;
      services: string[];
    },
  ];
  products: [
    {
      discount: number;
      visit: number;
      products: string[];
    },
  ];
}
