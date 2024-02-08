// src/app/api.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from '../../store/store';

type Service = {
  name: string;
  id: string;
};

export const servicesApi = createApi({
  reducerPath: 'servicesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://newadmin.flyksoft.com',
    prepareHeaders: (headers, { getState }) => {
      const user = (getState() as RootState).login.user;
      headers.set('token', user.accessToken);
      headers.set('branchId', '1');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getServices: builder.query<Service[], void>({
      query: () => '/services',
    }),
    createService: builder.mutation<Service, Partial<Service>>({
      query: (newPost) => ({
        url: '/services',
        method: 'POST',
        body: newPost,
      }),
    }),
    updateService: builder.mutation<
      Post,
      { id: number; updatedPost: Partial<Post> }
    >({
      query: ({ id, updatedPost }) => ({
        url: `/service/`,
        method: 'PUT',
        body: updatedPost,
      }),
    }),
    deleteService: builder.mutation<void, number>({
      query: (id) => ({
        url: `/service/${id}`,
        method: 'DELETE',
      }),
    }),
    getServiceDetails: builder.query<Service[], void>({
      query: ({ serviceId }) => `/service/${serviceId}/details`,
    }),
    getServiceEmployees: builder.query<Service[], void>({
      query: ({ serviceId }) => `/service/${serviceId}/details`,
    }),
    getServiceOnlineBooking: builder.query<Service[], void>({
      query: ({ serviceId }) => `/service/${serviceId}/details`,
    }),
  }),
});

export const {
  useGetServicesQuery,
  useGetServiceDetailsQuery,
  useGetServicesEmployeeQuery,
  useGetServicesOnlineBookingQuery,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
} = servicesApi;
