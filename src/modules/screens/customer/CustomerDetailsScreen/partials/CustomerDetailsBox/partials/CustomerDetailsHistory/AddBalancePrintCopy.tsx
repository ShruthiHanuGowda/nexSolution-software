import { Typography } from '@flyksoft/design/components';
import { useGetReceiptOptions } from 'apis/settings/receipt/receiptApi';
import { forwardRef } from "react";

interface BalanceData {
    addedBy: string;
    currencyType: string;
    amount: number;
    date: string;
    method: string;
    type: string;
    // Add other properties as needed
}

// Define props interface
interface AddBalancePrintProps {
    amount: number | null;
    method: "creditCard" | "cash" | "cheque";
    type: "payable" | "receiveable";
    balanceData: BalanceData;
}

// Use forwardRef to pass the ref to the div element and accept props
export const AddBalancePrintCopy = forwardRef<HTMLDivElement, AddBalancePrintProps>(({ balanceData, amount, method, type }, ref) => {
    const formattedAmountFinal = amount !== null ? `${balanceData?.currencyType} ${balanceData?.amount?.toFixed(2)}` : "N/A";
    const { data: receiptOptions } = useGetReceiptOptions();
    console.log("balanceData", balanceData)
    return (
        <div ref={ref}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>  {receiptOptions?.image ? (
                    <img src={receiptOptions?.image} alt='logo' height={60} />
                ) : (
                    <Typography fontSize={14} fontWeight={600}>
                        Logo
                    </Typography>
                )}</div>
                <div> <Typography
                    fontSize={14}
                    fontWeight={600}
                    sx={{ whiteSpace: 'pre-line' }}
                >
                    {receiptOptions?.header}
                </Typography></div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", border: "2px solid #D3D3D3", borderRadius: "15px", padding: "5px", margin: "10px" }}>
                <div>
                    <Typography fontSize={13} fontWeight={600}>
                        INVOICE TO:
                        <Typography
                            fontWeight="bold"
                        >
                            فاتورة إلى
                        </Typography>
                        <Typography fontSize={16} fontWeight={600}>
                            {balanceData?.addedBy}
                        </Typography>
                        {/* <Typography fontSize={13} fontWeight={600}>
                            {userInfo?.phone?.prefix} {userInfo?.phone?.number}
                        </Typography>
                        <Typography fontSize={13} fontWeight={600}>
                            {userInfo?.email}
                        </Typography>
                        <Typography fontSize={13} fontWeight={600}>
                            {userInfo?.address}
                        </Typography> */}
                    </Typography>
                </div>
                <div>
                    <Typography fontSize={"13px"} fontWeight={600}>
                        Amount Due
                    </Typography>
                    <Typography fontSize={"50px"} fontWeight={600}>
                        {formattedAmountFinal}
                    </Typography>
                    <Typography fontSize={"16px"} fontWeight={600}>
                        {balanceData?.date}
                    </Typography>
                </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", border: "1px solid #F5F5F5", borderRadius: "15px", padding: "5px", margin: "10px" }}>
                <div>
                    <Typography fontSize={"13px"} fontWeight={600}>
                        Payment Method:
                        <Typography
                            fontWeight="bold"
                        >
                            طريقة الدفع
                        </Typography>
                    </Typography>

                    <Typography fontSize={"13px"} fontWeight={600}>
                        {balanceData?.method}
                    </Typography>
                </div>
                {/* <div>
                    <Typography fontSize={"13px"} fontWeight={600}>
                        Time:
                    </Typography>
                    <Typography fontSize={"13px"} fontWeight={600}>
                        {balanceData?.time}
                    </Typography>
                </div> */}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", border: "1px solid #F5F5F5", borderRadius: "15px", padding: "5px", margin: "10px" }}>
                <div>
                    <Typography fontSize={"13px"} fontWeight={600}>
                        Description
                        <Typography
                            fontWeight="bold"
                        >
                            الوصف
                        </Typography>
                    </Typography>
                    <Typography fontSize={"13px"} fontWeight={600}>
                        {balanceData?.type}
                    </Typography>
                </div>
                <div>
                    <Typography fontSize={"13px"} fontWeight={600}>
                        Total
                    </Typography>
                    <Typography fontSize={"13px"} fontWeight={600}>
                        {formattedAmountFinal}
                    </Typography>
                </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", border: "1px solid #F5F5F5", borderRadius: "15px", padding: "5px", margin: "10px" }}>
                <div>
                    <Typography fontSize={"13px"} fontWeight={600}>
                        Total Amount:
                    </Typography>
                </div>
                <div>
                    <Typography fontSize={"13px"} fontWeight={600}>
                        {formattedAmountFinal}
                    </Typography>
                </div>
            </div>

            <div style={{ border: "1px solid #FFFFFF", borderRadius: "15px", padding: "5px", marginLeft: "10px", marginTop: "40px" }} >
                <Typography fontSize={"13px"} fontWeight={600}>
                    flyksoft
                </Typography>
                <Typography fontSize={"13px"} fontWeight={600}>
                    www.flyksoft.com
                </Typography>
            </div>
        </div>
    );
});
