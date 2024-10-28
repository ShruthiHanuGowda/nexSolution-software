import { TFile, TPhone } from './common';

export type TBusinessDetails = {
  name: string;
  country: string;
  email: string;
  currencyType: string;
  website?: string;
  id: string;
};

export type TBranch = {
  id: string;
  name: string;
  address: string;
  city: string;
  state?: string;
  zipcode?: string;
  gender?: string;
  description?: string;
  hideInSalonsList?: boolean;
  email: string;
  phone?: TPhone;
  emailCode?: string | null;
  mobileCode?: string | null;
  vatType: TVatType;
  profile?: TFile;
  images?: TFile[];
  location: TLocation;
  tags?: string[];
  isActive?: boolean;
};

export type TVatType = 'including' | 'excluding';

export type TBranchUpload = Omit<TBranch, 'profile' | 'images'> & {
  profile?: string;
  images?: string[];
};

export const DEFAULT_BRANCH: TBranch = {
  id: '',
  name: '',
  address: '',
  city: '',
  state: '',
  zipcode: '',
  gender: '',
  description: '',
  email: '',
  phone: { number: '', prefix: '+971' },
  profile: undefined,
  images: [],
  emailCode: '',
  vatType: 'including',
  mobileCode: '',
  location: {
    latItude: 25.276987,
    longItude: 55.296249,
  },
  tags: [],
};

export interface TLocation {
  latItude: number;
  longItude: number;
}

export type TBusinessImages = {
  profile?: TFile;
  cover?: TFile;
};
