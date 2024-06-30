import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

type Login = {
  username: string;
  password: string;
  device: string;
};

export const loginApi = createApi({
  reducerPath: 'loginApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BASE_URL,
  }),
  endpoints: (builder) => ({
    login: builder.mutation<Login, Partial<Login>>({
      query: (login) => ({
        url: '/login',
        method: 'POST',
        body: login,
      }),
    }),
  }),
});

export const { useLoginMutation } = loginApi;
