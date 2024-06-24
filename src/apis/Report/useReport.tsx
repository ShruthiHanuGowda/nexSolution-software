import { useQuery } from "react-query";
import { backbarReportApi, backbarReportRequest, backbarReportResponse, productInventoryReportApi, productInventoryReportRequest, productInventoryReportResponse, productSalesReportApi, productSalesReportRequest, productSalesReportResponse, salesReportApi, salesReportApiRequest, salesReportApiResponse, serviceSalesReportApi, serviceSalesReportRequest, serviceSalesReportResponse } from "./ReportApi";

export const useBackbarReport = (data: backbarReportRequest, options?: any) => {
    const result = useQuery<backbarReportResponse>(
        ['reports', 'BackbarRepor', data],
        async () => await backbarReportApi(data),
        options
    );
    return result;
};




export const useProductInventoryReport = (data: productInventoryReportRequest, options?: any) => {
    const result = useQuery<productInventoryReportResponse>(
        ['reports', 'productInventoryReport', data],
        async () => await productInventoryReportApi(data),
        options
    );
    return result;
};





export const useproductSalesReport = (data: productSalesReportRequest, options?: any) => {
    const result = useQuery<productSalesReportResponse>(
        ['reports', 'productSalesReportApi', data],
        async () => await productSalesReportApi(data),
        options
    );
    return result;
};



export const useserviceSalesReport = (data: serviceSalesReportRequest, options?: any) => {
    const result = useQuery<serviceSalesReportResponse>(
        ['reports', 'serviceSalesReport', data],
        async () => await serviceSalesReportApi(data),
        options
    );
    return result;
};



export const usesalesReport = (data: salesReportApiRequest, options?: any) => {
    console.log({ options }, data.employees.length)
    const result = useQuery<salesReportApiResponse>(
        ['reports', 'salesReport', data],
        async () => await salesReportApi(data),
        options

    );
    return result;
};
