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

interface UpdateEmployeeRequest {
  birthday?: string;
  category: string;
  displayName?: string;
  email: string;
  enableOnlineBooking: boolean;
  firstName: string;
  gender?: 'female' | 'male' | 'nonBinary';
  id: string;
  isServiceProvider: boolean;
  lastName: string;
  phone: {
    number: string;
    prefix: string;
  };
  requireCreditCard: boolean;
  timeClockPin?: string;
  userType?: string;
}


interface ActiveCommissionTypes{
  
    enableServiceCommission: boolean,
    enableProductCommission: boolean,
    enableHourlyCommission: boolean,
    enableSalary: boolean,
  
}

export interface GetEmployeeCompensationResponse {
  currencyType: string;
  hourlyCommission: {
    amount: number;
    isActive: boolean;
  };
  productCommission: {
    defaultPercentage: number;
    isActive: boolean;
  };
  salary: {
    amount: number;
    isActive: boolean;
    
  };
  serviceCommission: {
    basic: { defaultPercentage?: number;};
    isActive: boolean;
    serviceCommissionType?: 'basic'|'slidingScale';
    sliding: {
      tiers: {
        id?:string|null;
        commission: number;
        from: number;
        to: number;
        
      }[];
      type: 'progressive'|'zeroBased';
     
    };
   
  };
 
}






const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const user: any = (getState() as RootState).login.user;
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
      const user: any = (getState() as RootState).login.user;
      headers.set('token', user.accessToken);
      headers.set('branchId', '1');
      return headers;
    },
  }),
  tagTypes: [
    'Employees',
    'Employee',
    'WorkingHours',
    'EmployeeCompensation',
    'NotificationOptions',
  ],
  endpoints: (builder) => ({

    // createEmployee: builder.mutation<Employee, Partial<Employee>>({
    //   query: (newEmployee) => ({
    //     url: '/employee',
    //     method: 'POST',
    //     body: newEmployee,
    //   }),
    //   invalidatesTags: ['Employees'],
    //   // onQueryStarted: (args, { dispatch, queryFulfilled }) => {
    //   //   return queryFulfilled.then(() => {
    //   //     // Navigate back here
    //   //     // history.back();
    //   //   });
    //   // },
    // }),
    // updateEmployee: builder.mutation<{status:boolean}, UpdateEmployeeRequest>({
    //   query: ({ updatedEmployee }:{updatedEmployee:UpdateEmployeeRequest}) => {
    //     return {
    //       url: `/employee`,
    //       method: 'PUT',
    //       body: updatedEmployee,
    //     };
    //   },
    //   invalidatesTags: ['Employees', 'Employee'],
    //   onQueryStarted: (args, { dispatch, queryFulfilled }) => {
    //     return queryFulfilled.then(() => {
    //       // Navigate back here
    //       history.back();
    //     });
    //   },
    // }),
    deleteEmployee: builder.mutation<void, string>({
      query: (id) => ({
        url: `/employee/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Employees'],
    }),
    archiveEmployee: builder.mutation<void, { id: string }>({
      query: ({ id }) => ({
        url: `/employee/${id}/archive`,
        method: 'PATCH',
        body: { isArchived: true },
      }),
      invalidatesTags: ['Employees', 'Employee'],
    }),

    getEmployeenotificationOptions: builder.query<Employee, { id: string }>({
      query: ({ id }) => `/employee/${id}/notificationOptions`,
      providesTags: ['NotificationOptions'],
    }),
    getEmployeePermissions: builder.query<Employee, { id: string }>({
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
      // invalidatesTags: ['Employees', 'Employee'],
    }),
    getWorkingHours: builder.query<void, { id: string, startDate: string, endDate: string }>({
      query: ({ id, startDate, endDate }) =>
        `/employee/${id}/workingHours?startDate=${startDate}&endDate=${endDate}`,
      providesTags: ['WorkingHours'],
    }),
    createWorkingHours: builder.mutation<void, void>({
      query: ({ createWoringHourBody }) => {
        return {
          url: `/employee/workingHours`,
          method: 'POST',
          body: createWoringHourBody,
        };
      },
      invalidatesTags: ['WorkingHours'],
    }),
    getWorkingHoursForDate: builder.query<void, { employeeId: string, date: string }>({
      query: ({ employeeId, date }) =>
        `/employee/${employeeId}/workingHour/${date}`,
    }),
    getEmployeeCompensation: builder.query<GetEmployeeCompensationResponse, { employeeId: string }>({
      query: ({ employeeId }) => `/employee/${employeeId}/compensation`,
      providesTags: ['EmployeeCompensation'],
    }),
    updateActiveCommissionTypesEmpmloyee: builder.mutation<void, {id: string,activeCommissionTypes: ActiveCommissionTypes}>({
        query: ({ id, activeCommissionTypes }) => ({
          url: `/employee/${id}/activeCommissionTypes`,
          method: 'PATCH',
          body: activeCommissionTypes,
        }),
        invalidatesTags: ['EmployeeCompensation'],
      }),
    updateNotificationOptionsEmployee: builder.mutation<void, number>({
      query: ({ id, notificationOptions }) => {
        return {
          url: `/employee/${id}/notificationOptions`,
          method: 'PATCH',
          body: notificationOptions,
        };
      },
      invalidatesTags: ['NotificationOptions'],
    }),
  }),
});

export const {
  // useGetEmployeesQuery,
  // useCreateEmployeeMutation,
  // useUpdateEmployeeMutation,
  useDeleteEmployeeMutation,
  useArchiveEmployeeMutation,
  // useGetEmployeeDetailsQuery,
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
