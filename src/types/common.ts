export type TFile = {
  file: string;
  url: string;
  title?: string;
};

export type TPhone = {
  prefix: string;
  number: string;
};

// eslint-disable-next-line @typescript-eslint/ban-types
export type TAPIListResult<T, D = {}> = {
  results: T[];
} & D;

export type TPaginatedAPIResult<T> = TAPIListResult<
  T,
  {
    maxItemsCount: number;
    currentPage: number;
    lastPage: number;
  }
>;
