import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

type Login = {
  username: string;
  password: string;
  device: string;
};

export const loginApi = createApi({
  reducerPath: 'loginApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://newadmin.flyksoft.com',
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
