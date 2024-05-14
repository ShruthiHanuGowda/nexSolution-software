import { AxiosError } from 'axios';

export const getErrorText = (error: unknown) => {
  if (error instanceof AxiosError) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return ((error as AxiosError)?.response?.data as any)?.error;
  }

  if (error instanceof Error) {
    return error.message;
  }
  return 'Unknown error';
};
