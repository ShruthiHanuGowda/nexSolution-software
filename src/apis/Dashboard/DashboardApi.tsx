import axios from 'axios';

import { BASE_URL } from '@flyksoft/helpers/constants';



export interface dailyInformationApiResult {

  appointmentsCompleted: {
    total: number,
    completed: number
  },
  onlineCustomers: {
    total: number,
    online: number
  },
  newCustomers: {
    total: number,
    new: number
  }

}
export const DashBoarddailyInformationApi = async (): Promise<dailyInformationApiResult> => {
  const response = await axios.get(`${BASE_URL}/dailyInformation`);
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export interface DashBoardsalesGraphResult {

  appointmentCount: number,
  totalValue: number,
  currencyType: string,
  results: {
    date: string,
    price: number
  }[]

}

export const DashBoardsalesGraphApi = async (startDate: string, endDate?: string | null): Promise<DashBoardsalesGraphResult> => {
  const response = await axios.get(`${BASE_URL}/salesGraph`, { params: { startDate, endDate } });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}




export interface DashBoardTopEmployeesResult {
  maxItemsCount: number,
  currentPage: number,
  lastPage: number,
  results: {
    id: string,
    name: string,
    image: string,
    createdAt: string,
    hoursOfWork: number,
    servicesDone: number,
    phone: {
      prefix: string,
      number: string
    },
    email: string
  }[]
}
export const DashBoardTopEmployeesApi = async (startDate: string, endDate?: string, page?: number, itemCount?: number): Promise<DashBoardTopEmployeesResult> => {
  const response = await axios.get(`${BASE_URL}/topEmployees`, { params: { startDate, endDate, page, itemCount } });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export interface DashBoardTodoListApiResult{
  
    maxItemsCount: Number,
    currentPage: Number,
    lastPage: Number,
    results: {
        id: string,
        date: string,
        name: string,
        status: string,
        description: string
      }[]
  
}

export const DashBoardTodoListApi = async (startDate: string, endDate?: string,page?: number, itemCount?: number ): Promise<DashBoardTodoListApiResult> => {
  const response = await axios.get(`${BASE_URL}/todos`, { params: { startDate, endDate, page, itemCount } });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}


