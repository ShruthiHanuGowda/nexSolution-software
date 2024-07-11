import { useQuery } from "react-query";
import { DashBoardTodoListApi, DashBoardTodoListApiResult, DashBoardTopEmployeesApi, DashBoardTopEmployeesResult, DashBoarddailyInformationApi, DashBoardsalesGraphApi, DashBoardsalesGraphResult, dailyInformationApiResult } from "./DashboardApi";

export const usedailyInformation = (options?: any) => {
    const result = useQuery<dailyInformationApiResult>(
        ['dashboad', 'dailyInformation'],
        async () => await DashBoarddailyInformationApi(),
        options
    );
    return result;
};



export const useDashBoardsalesGraph = (startDate: string, endDate?: string | null, options?: any) => {
    const result = useQuery<DashBoardsalesGraphResult>(
        ['dashboad', 'DashBoardsalesGraph'],
        async () => await DashBoardsalesGraphApi(startDate, endDate),
        options
    );
    return result;
};


export const useDashBoardTopEmployees = (startDate: string, endDate?: string, page?: number, itemCount?: number, options?: any) => {
    const result = useQuery<DashBoardTopEmployeesResult>(
        ['dashboad', 'DashBoardTopEmployees'],
        async () => await DashBoardTopEmployeesApi(startDate, endDate, page, itemCount),
        options
    );
    return result;
};

export const useDashBoardTodoList = (startDate: string, endDate?: string, page?: number, itemCount?: number, options?: any) => {
    const result = useQuery<DashBoardTodoListApiResult>(
        ['dashboad', 'todolist'],
        async () => await DashBoardTodoListApi(startDate, endDate, page, itemCount),
        options
    );
    return result;
};




