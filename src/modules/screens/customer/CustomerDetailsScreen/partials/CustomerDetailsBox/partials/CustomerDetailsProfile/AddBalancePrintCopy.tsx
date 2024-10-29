import {
    Box,
    Typography
} from '@flyksoft/design/components';
import { useGetReceiptOptions } from 'apis/settings/receipt/receiptApi';
import React, { forwardRef, useEffect } from "react";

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

        useEffect(() => {
            const styleSheet = document.createElement("style");
            styleSheet.type = "text/css";
            styleSheet.innerText = printStyles;
            document.head.appendChild(styleSheet);

            return () => {
                document.head.removeChild(styleSheet);
            };
        }, []);

        return (
            <>
                <Box
                    id='logoBox'
                    sx={{
                        borderTopLeftRadius: '20px',
                        borderTopRightRadius: '20px',
                        px: 4,
                        py: 4,
                        backgroundColor: '#fff',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    {receiptOptions?.image ? (
                        <img src={receiptOptions?.image} alt='logo' height={60} />
                    ) : (
                        <Typography fontSize={14} fontWeight={600}>
                            Logo
                        </Typography>
                    )}
                    <Typography
                        fontSize={14}
                        fontWeight={600}
                        sx={{ whiteSpace: 'pre' }}
                    >
                        {receiptOptions?.header}
                    </Typography>
                </Box>
                <div ref={ref} className="print-container" style={styles.container}>
                    <table style={styles.table} aria-label="Balance Print Details">
                        <thead>
                            <tr>
                                <th style={styles.header} colSpan={2}>Invoice To:</th>
                                <th style={styles.amountDue}>
                                    <strong>Amount Due:</strong> {formattedAmountFinal} <br />
                                    {date} {time}
                                </th>
                            </tr>
                            <tr>
                                <td style={styles.cells} colSpan={2}>
                                    {userInfo?.firstName} {userInfo?.lastName}<br />
                                    {userInfo?.phone?.prefix} {userInfo?.phone?.number}<br />
                                    {userInfo?.email}<br />
                                    {userInfo?.address}
                                </td>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="advancePaymentRow" style={styles.row}>
                                <td colSpan={2} style={styles.cell}><strong>Advance Payment:</strong> {formattedAmountFinal}</td>
                            </tr>
                            <tr className="advancePaymentRow" style={styles.advancePaymentRow}>
                                <td colSpan={2} style={styles.cell}><strong>Payment By:</strong> {method}</td>
                            </tr>
                            <tr style={styles.rowAlt}>
                                <td colSpan={2} style={styles.cell}><strong>Total Amount:</strong> {formattedAmountFinal}0</td>
                            </tr>
                            <tr style={styles.row}>
                                <td colSpan={2} style={styles.cell}><strong>flyksoft</strong></td>
                            </tr>
                            <tr style={styles.rowAlt}>
                                <td colSpan={2} style={styles.cell}>www.flyksoft.com</td>
                            </tr>
                        </tbody>
                    </table>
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

// Print styles
const printStyles = `
@media print {
    body {
        margin: 0;
        padding: 20px;
    }
    .print-container {
        width: 100%;
        height: auto;
        box-shadow: none;
        border: none;
        height: 600px;
    }
    table {
        page-break-inside: avoid;
        width: 100%;
        max-width: none;
    }
    th, td {
        page-break-inside: avoid;
        border: none;
    }
    .advancePaymentRow {
        background-color: #d9d9d9 !important;
    }
}
`;

