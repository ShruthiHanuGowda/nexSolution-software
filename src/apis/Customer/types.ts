export interface CustomerSummary {
  id: string;
  name: string;
  image?: string;
  email?: string;
  phone: string;
  address?: string;
  birthday?: string;
  customerSince: string;
  lastVisit: string;
  sales: number;
  balance: number;
  cancellations: number;
  points: number;
  currencyType: string;
}
