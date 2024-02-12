import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from '../../store/store';

type Employee = {
  name: string;
  image: string;
  id: string;
};

export const employeesApi = createApi({
  reducerPath: 'employeesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://newadmin.flyksoft.com',
    prepareHeaders: (headers, { getState }) => {
      const user = (getState() as RootState).login.user;
      headers.set('token', user.accessToken);
      headers.set('branchId', '1');
      return headers;
    },
  }),
  tagTypes: ['employees', 'employee'],
  endpoints: (builder) => ({
    getEmployees: builder.query<Employee[], void>({
      query: ({ showArchived = false, query, page = 1, itemCount }) =>
        `/employees?showArchived=${showArchived}&query=${query}&page=${page}&itemCount=${itemCount}`,
      providesTags: ['employees'],
    }),
    createEmployee: builder.mutation<Employee, Partial<Employee>>({
      query: (newEmployee) => ({
        url: '/employee',
        method: 'POST',
        body: newEmployee,
      }),
      invalidatesTags: ['employees'],
    }),
    updateEmployee: builder.mutation<Employee, Partial<Employee>>({
      query: ({ updatedEmployee }) => {
        console.log('updateEmployee: ', updatedEmployee);
        return {
          url: `/employee`,
          method: 'PUT',
          body: updatedEmployee,
        };
      },
      invalidatesTags: ['employees', 'employee'],
    }),
    deleteEmployee: builder.mutation<void, number>({
      query: (id) => ({
        url: `/employee/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['employees'],
    }),
    archiveEmployee: builder.mutation<void, number>({
      query: ({ id }) => ({
        url: `/employee/${id}/archive`,
        method: 'PATCH',
        body: { isArchived: true },
      }),
      invalidatesTags: ['employees', 'employee'],
    }),
    getEmployeeDetails: builder.query<Employee, void>({
      query: ({ id }) => `/employee/${id}/details`,
      providesTags: ['employee'],
    }),
    getEmployeenotificationOptions: builder.query<Employee, void>({
      query: ({ id }) => `/employee/${id}/notificationOptions`,
    }),
    getEmployeePermissions: builder.query<Employee, void>({
      query: ({ id }) => `/employee/${id}/permissions`,
    }),
    updateEmployeeProfileImage: builder.mutation<void, void>({
      query: ({ id, image }) => {
        var bodyFormData = new FormData();
        bodyFormData.append('image', image);
        console.log({ bodyFormData, image });
        return {
          url: `/employee/${id}/image`,
          method: 'PATCH',
          body: bodyFormData,
          formData: true,
        };
      },
      invalidatesTags: ['employees', 'employee'],
    }),
  }),
});

console.log('employeesApi: ', employeesApi);

export const {
  useGetEmployeesQuery,
  useCreateEmployeeMutation,
  useUpdateEmployeeMutation,
  useDeleteEmployeeMutation,
  useArchiveEmployeeMutation,
  useGetEmployeeDetailsQuery,
  useGetEmployeenotificationOptionsQuery,
  useGetEmployeePermissionsQuery,
  useUpdateEmployeeProfileImageMutation,
} = employeesApi;
