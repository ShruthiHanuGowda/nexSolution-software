export type TFile = {
  file: string;
  url: string;
};

export type TPhone = {
  prefix: string;
  number: string;
};

// eslint-disable-next-line @typescript-eslint/ban-types
export type TAPIListResult<T, D = {}> = {
  results: T[];
} & D;
