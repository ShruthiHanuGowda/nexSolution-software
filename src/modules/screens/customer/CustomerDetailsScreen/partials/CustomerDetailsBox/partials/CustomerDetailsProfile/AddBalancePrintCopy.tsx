import {
    Typography
} from '@flyksoft/design/components';
import { useGetReceiptOptions } from 'apis/settings/receipt/receiptApi';
import React, { forwardRef } from "react";

interface UserInfo {
    firstName: string;
    lastName: string;
    email: string;
    phone: {
        prefix: string;
        number: string;
    };
    address: string;
}

interface AddBalancePrintProps {
    amount: number | null;
    method: "creditCard" | "cash" | "cheque";
    type: "payable" | "receiveable";
    userInfo: UserInfo; // Only keep the necessary props
    date: "";
    time: "";
    currencyType: ""
}

// Use forwardRef to pass the ref to the div element
export const AddBalancePrintCopy = forwardRef<HTMLDivElement, AddBalancePrintProps>(
    ({ amount, method, type, date, time, userInfo, currencyType }, ref) => {
        const formattedAmountFinal = amount !== null ? `${currencyType} ${amount?.toFixed(2)}` : "N/A";
        const { data: receiptOptions } = useGetReceiptOptions();
        return (
            <>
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
                                {userInfo?.firstName} {userInfo?.lastName}
                            </Typography>
                            <Typography fontSize={13} fontWeight={600}>
                                {userInfo?.phone?.prefix} {userInfo?.phone?.number}
                            </Typography>
                            <Typography fontSize={13} fontWeight={600}>
                                {userInfo?.email}
                            </Typography>
                            <Typography fontSize={13} fontWeight={600}>
                                {userInfo?.address}
                            </Typography>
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
                            {date}
                        </Typography>
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", border: "1px solid #F5F5F5", borderRadius: "15px", padding: "5px", margin: "10px" }}>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Payment Method
                        </Typography>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            {method}
                        </Typography>
                    </div>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Time:
                        </Typography>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            {time}
                        </Typography>
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", border: "1px solid #F5F5F5", borderRadius: "15px", padding: "5px", margin: "10px" }}>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Description
                        </Typography>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            {type}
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
            </>
        );
    }
);

// CSS styles for the pop-up paper effect
const styles: { [key: string]: React.CSSProperties } = {
    container: {
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(255, 255, 255, 0.8)",
        borderRadius: "10px",
    },
    table: {
        width: "100%",
        maxWidth: "800px",
        borderCollapse: "collapse",
        borderRadius: "8px",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
        backgroundColor: "white",
    },
    header: {
        paddingLeft: "15px",
        // paddingTop: "10px",
        textAlign: "left",
        backgroundColor: "#f1f1f1",
        borderTopLeftRadius: "8px",
        borderTopRightRadius: "8px",
        border: "none",
    },
    amountDue: {
        textAlign: "right", // Align text to the right
        padding: "15px", // Ensure padding for the cell
        fontWeight: "bold", // Make the text bold
        backgroundColor: "#f1f1f1", // Optional: same background as header for consistency
    },
    row: {
        backgroundColor: "#fff",
    },
    rowAlt: {
        backgroundColor: "#f2f2f2",
    },
    advancePaymentRow: {
        backgroundColor: "#d9d9d9", // Light grey color for Advance Payment row
    },
    cell: {
        padding: "15px",
        border: "none",
    },
    cells: {
        paddingLeft: "15px",
        border: "none",
    },
};


