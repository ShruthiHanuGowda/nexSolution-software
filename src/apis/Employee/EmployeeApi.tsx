import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { RootState } from '../../store/store';


type Employee = {
  name: string;
  image: string;
  id: string;
};

interface SetEmployeeImageRequest {
  
  id: string;
  image: string;

}
interface ResponseSetEmployeeImage {
  
  image: string;

}
const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const user = (getState() as RootState).login.user;
    headers.set('token', user.accessToken);
    headers.set('branchId', '1');
    return headers;
  },
});
// const baseQueryWithReauth = async (args, api, extraOptions) => {
//   let result = await baseQuery(args, api, extraOptions);
//   if (result.error && result.error.status === 401) {
//     // try to get a new token
//     const refreshResult = await baseQuery(
//       '/get/refreshToken',
//       api,
//       extraOptions
//     );
//     if (refreshResult.data) {
//       // store the new token
//       api.dispatch(setUser(refreshResult.data));
//       // retry the initial query
//       result = await baseQuery(args, api, extraOptions);
//     } else {
//       // api.dispatch(loggedOut());
//     }
//   }
//   return result;
// };


export const employeesApi = createApi({
  reducerPath: 'employeesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      const user = (getState() as RootState).login.user;
      headers.set('token', user.accessToken);
      headers.set('branchId', '1');
      return headers;
    },
  }),
  tagTypes: [
    'employees',
    'employee',
    'workingHours',
    'employeeCompensation',
    'notificationOptions',
  ],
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
      // onQueryStarted: (args, { dispatch, queryFulfilled }) => {
      //   return queryFulfilled.then(() => {
      //     // Navigate back here
      //     // history.back();
      //   });
      // },
    }),
    updateEmployee: builder.mutation<Employee, Partial<Employee>>({
      query: ({ updatedEmployee }) => {
        return {
          url: `/employee`,
          method: 'PUT',
          body: updatedEmployee,
        };
      },
      invalidatesTags: ['employees', 'employee'],
      onQueryStarted: (args, { dispatch, queryFulfilled }) => {
        return queryFulfilled.then(() => {
          // Navigate back here
          history.back();
        });
      },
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
    getEmployeeDetails: builder.query<Employee, {id:string}>({
      query: ({ id }) => `/employee/${id}/details`,
      providesTags: ['employee'],
    }),
    getEmployeenotificationOptions: builder.query<Employee, void>({
      query: ({ id }) => `/employee/${id}/notificationOptions`,
      providesTags: ['notificationOptions'],
    }),
    getEmployeePermissions: builder.query<Employee, void>({
      query: ({ id }) => `/employee/${id}/permissions`,
    }),
    updateEmployeeProfileImage: builder.mutation<ResponseSetEmployeeImage, SetEmployeeImageRequest>({
      query: ({ id, image }) => {
        const bodyFormData = new FormData();
        bodyFormData.append('image', image);
        return {
          url: `/employee/${id}/image`,
          method: 'PATCH',
          body: bodyFormData,
          formData: true,
        };
      },
      async onQueryStarted(args, { queryFulfilled, dispatch }) {
      
        try {

            const { data: updatedImage } = await queryFulfilled;

            dispatch(
                employeesApi.util.updateQueryData('getEmployeeDetails', {id:args.id}, (draft) => {
                  console.log('here');
                  
                  console.log(draft.image);
                  
                    // let project = draft?.find((item) => item?.id === args?.id);

                    // project.thumbnail = updatedProject?.thumbnail;
                    // project.title = updatedProject?.title;
                    // project.category = updatedProject?.category;
                    // project.description = updatedProject?.description;
                    // project.demo = updatedProject?.demo;

                })
            )

        } catch (error:any) {
            console.log("test: "+error.message)
        }

    }
    }),
    getWorkingHours: builder.query<void, void>({
      query: ({ id, startDate, endDate }) =>
        `/employee/${id}/workingHours?startDate=${startDate}&endDate=${endDate}`,
      providesTags: ['workingHours'],
    }),
    createWorkingHours: builder.mutation<void, void>({
      query: ({ createWoringHourBody }) => {
        return {
          url: `/employee/workingHours`,
          method: 'POST',
          body: createWoringHourBody,
        };
      },
      invalidatesTags: ['workingHours'],
    }),
    getWorkingHoursForDate: builder.query<void, void>({
      query: ({ employeeId, date }) =>
        `/employee/${employeeId}/workingHour/${date}`,
    }),
    getEmployeeCompensation: builder.query<void, void>({
      query: ({ employeeId }) => `/employee/${employeeId}/compensation`,
      providesTags: ['employeeCompensation'],
    }),
    updateActiveCommissionTypesEmpmloyee: builder.mutation<void, number>({
      query: ({ id, activeCommissionTypes }) => ({
        url: `/employee/${id}/activeCommissionTypes`,
        method: 'PATCH',
        body: activeCommissionTypes,
      }),
      invalidatesTags: ['employeeCompensation'],
    }),
    updateNotificationOptionsEmployee: builder.mutation<void, number>({
      query: ({ id, notificationOptions }) => {
        return {
          url: `/employee/${id}/notificationOptions`,
          method: 'PATCH',
          body: notificationOptions,
        };
      },
      invalidatesTags: ['notificationOptions'],
    }),
  }),
});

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
  useGetWorkingHoursQuery,
  useCreateWorkingHoursMutation,
  useGetWorkingHoursForDateQuery,
  useGetEmployeeCompensationQuery,
  useUpdateActiveCommissionTypesEmpmloyeeMutation,
  useUpdateNotificationOptionsEmployeeMutation,
} = employeesApi;
