// import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
// import { RootState } from '../../store/store';

// type Service = {
//   name: string;
//   id: string;
// };

// export const servicesApi = createApi({
//   reducerPath: 'servicesApi',
//   baseQuery: fetchBaseQuery({
//     baseUrl: import.meta.env.VITE_BASE_URL,
//     prepareHeaders: (headers, { getState }) => {
//       const user = (getState() as RootState).login.user as any;
//       headers.set('token', user.accessToken);
//       headers.set('branchId', '1');
//       return headers;
//     },
//     // async onQueryFailed({ error, query }) {
//     //   if (error.status === 401) {
//     //     try {
//     //       const response = await fetch(
//     //         'https://newadmin.flyksoft.com/get/refreshToken',
//     //         {
//     //           method: 'POST',
//     //           headers: {
//     //             'Content-Type': 'application/json',
//     //           },
//     //           body:{token:query.token}
//     //         }
//     //       );
//     //       if (!response.ok) {
//     //         throw new Error('Failed to refresh token');
//     //       }
//     //       const { accessToken } = await response.json();
//     //       console.log('acToken-refresh: ' ,accessToken)
//     //       return fetchBaseQuery.originalQuery(query);
//     //     } catch (error) {
//     //       console.error('Failed to refresh token:', error.message);
//     //     }
//     //   }
//     //   throw error;
//     // },
//   }),
//   endpoints: (builder) => ({
//     getServices: builder.query<any, void>({
//       query: () => '/services',
//     }),
//     createService: builder.mutation<Service, Partial<Service>>({
//       query: (newPost) => ({
//         url: '/services',
//         method: 'POST',
//         body: newPost,
//       }),
//     }),
//     updateService: builder.mutation<
//       Post,
//       { id: number; updatedPost: Partial<Post> }
//     >({
//       query: ({ id, updatedPost }) => ({
//         url: `/service/`,
//         method: 'PUT',
//         body: updatedPost,
//       }),
//     }),
//     deleteService: builder.mutation<void, number>({
//       query: (id) => ({
//         url: `/service/${id}`,
//         method: 'DELETE',
//       }),
//     }),
//     getServiceDetails: builder.query<Service[], void>({
//       query: ({ serviceId }) => `/service/${serviceId}/details`,
//     }),
//     getServiceEmployees: builder.query<Service[], void>({
//       query: ({ serviceId }) => `/service/${serviceId}/details`,
//     }),
//     getServiceOnlineBooking: builder.query<Service[], void>({
//       query: ({ serviceId }) => `/service/${serviceId}/details`,
//     }),
//   }),
// });

// export const {
//   useGetServicesQuery,
//   useGetServiceDetailsQuery,
//   useGetServicesEmployeeQuery,
//   useGetServicesOnlineBookingQuery,
//   useCreateServiceMutation,
//   useUpdateServiceMutation,
//   useDeleteServiceMutation,
// } = servicesApi;
