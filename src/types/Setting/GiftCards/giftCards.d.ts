import { string } from 'yup';

export interface newGiftCardsProps {
  code: string | undefined;
  balance: number | undefined;
  customer: string | undefined;
  purchaseBy;
  note?: string;
  id?: string;
}

export interface GiftCardsResultProps {
  currentPage: number;
  lastPage: number;
  maxItemsCount: number;
  results: {
    balance: number;
    code: string;
    customer: { firstName: string; lastName: string; id: string };
    purchaseBy: { firstName: string; lastName: string; id: string };
    id: string;
  }[];
}

export interface GiftCardsDetailsProps {
  id: string;
  code: string;
  balance: number;
  currencyType: string;
  customer: {
    firstName: string;
    lastName: string;
    id: string;
  };
  purchaseBy: {
    firstName: string;
    lastName: string;
    id: string;
  };
  usageHistory: {
    date: string;
    amount: number;
    remainBalance: number;
    type: Istring;
  }[];
  createdAt: string;
  note?: string;
}

interface giftCardArtwork {
  statics: [
    {
      file: 'string';
      url: 'string';
    },
  ];
  artworks: [
    {
      id: 'string';
      file: 'string';
      url: 'string';
    },
  ];
}
