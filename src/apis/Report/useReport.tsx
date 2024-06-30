import { useQuery } from "react-query";
import { backbarReportApi, backbarReportRequest, backbarReportResponse, productInventoryReportApi, productInventoryReportRequest, productInventoryReportResponse, productSalesReportApi, productSalesReportRequest, productSalesReportResponse, salesReporstServiceRequest, salesReportApi, salesReportApiRequest, salesReportApiResponse, salesReportGiftcertificateApi, salesReportMembershipApi, salesReportPackageApi, salesReportPackageExportApi, salesReportProductApi, salesReportServiceApi, serviceSalesReportApi, serviceSalesReportRequest, serviceSalesReportResponse } from "./ReportApi";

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




export const usesalesReportService = (data: salesReporstServiceRequest, options?: any) => {
    console.log({ options }, data.employees.length)
    const result = useQuery<{
        currencyType: string,
        total: string,
        results: {
            code: string,
            customer: string,
            name: string,
            date: string,
            time: string,
            price: string
        }[]
    }>(
        ['reports', 'salesReport', 'Service', data],
        async () => await salesReportServiceApi({ ...data }),
        options

    );
    return result;
};


export const usesalesReportProduct = (data: salesReporstServiceRequest, options?: any) => {
    console.log({ options }, data.employees.length)
    const result = useQuery<{
        currencyType: string,
        total: string,
        results: {
            barcode: string,
            customer: string,
            name: string,
            brand: string,
            quantity: number,
            price: string
        }[]
    }>(
        ['reports', 'salesReport', 'Product', data],
        async () => await salesReportProductApi({ ...data }),
        options

    );
    return result;
};



export const usesalesReportMembership = (data: salesReporstServiceRequest, options?: any) => {
    console.log({ options }, data.employees.length)
    const result = useQuery<{
        currencyType: string,
        total: string,
        results: {
            name: string,
            customer: string,
            period: string,
            price: string
        }[]
    }>(
        ['reports', 'salesReport', 'membership', data],
        async () => await salesReportMembershipApi({ ...data }),
        options

    );
    return result;
};


export const usesalesReportPackage = (data: salesReporstServiceRequest, options?: any) => {
    console.log({ options }, data.employees.length)
    const result = useQuery<{
        currencyType: string,
        total: string,
        results: {
            name: string,
            customer: string,
            type: string,
            price: string
        }[]
    }>(
        ['reports', 'salesReport', 'Package', data],
        async () => await salesReportPackageApi({ ...data }),
        options

    );
    return result;
};


export const usesalesReportGiftcertificate = (data: salesReporstServiceRequest, options?: any) => {
    console.log({ options }, data.employees.length)
    const result = useQuery<{
        currencyType: string,
        total: string,
        results: {
            code: string,
            ownerCustomer: string,
            purchaseCustomer: string,
            value: string,
            price: string
        }[]
    }>(
        ['reports', 'salesReport', 'Giftcertificate', data],
        async () => await salesReportGiftcertificateApi({ ...data }),
        options

    );
    return result;
};
