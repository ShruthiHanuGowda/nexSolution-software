import { Typography } from '@flyksoft/design/components';
import { useGetReceiptOptions } from 'apis/settings/receipt/receiptApi';
import { forwardRef } from 'react';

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
    date: string;
    time: string;
    currencyType: string;
}

// Use forwardRef to pass the ref to the div element
export const AddBalancePrintCopy = forwardRef<HTMLDivElement, AddBalancePrintProps>(
    ({ amount, method, type, date, time, userInfo, currencyType }, ref) => {
        const formattedAmountFinal = amount !== null ? `${currencyType} ${amount?.toFixed(2)}` : "N/A";
        const { data: receiptOptions } = useGetReceiptOptions();
        console.log("receiptOptions", receiptOptions, amount, method, type, date, time, userInfo, currencyType, ref)
        let typeUpdate;
        if (type === "payable") {
            typeUpdate = "Advance Payment";
        } else if (type === "receiveable") {
            typeUpdate = "Receivable";
        } else {
            typeUpdate = undefined; // or null
        }
        return (
            <div ref={ref} style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "15px", margin: "25px 0" }}>
                    <div>
                        {receiptOptions?.image ? (
                            <img src={receiptOptions.image} alt='logo' height={60} />
                        ) : (
                            <Typography fontSize={14} fontWeight={600}>
                                Logo
                            </Typography>
                        )}
                    </div>
                    <div>
                        <Typography fontSize={14} fontWeight={600} sx={{ whiteSpace: 'pre-line' }}>
                            {receiptOptions?.header}
                        </Typography>
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", border: "1px solid #D3D3D3", borderRadius: "15px", padding: "15px", margin: "30px 0" }}>
                    <div>
                        <Typography fontSize={13} fontWeight={600}>
                            INVOICE TO:
                            <Typography fontWeight="bold">فاتورة إلى</Typography>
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
                        <Typography fontSize={"25px"} fontWeight={600}>
                            {formattedAmountFinal}
                        </Typography>
                        <Typography fontSize={"16px"} fontWeight={600}>
                            {date}
                        </Typography>
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", padding: "5px", margin: "10px 0" }}>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Invoice Number:
                        </Typography>
                        <Typography
                            component="span"
                            fontSize={14}
                            fontWeight="bold !important"
                            sx={{
                                display: 'block',

                            }}
                        >
                            رقم الفاتورة
                        </Typography>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            #
                        </Typography>
                    </div>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Payment Method
                        </Typography>
                        <Typography
                            component="span"
                            fontSize={14}
                            fontWeight="bold"
                            sx={{
                                display: 'block',
                            }}
                        >
                            طريقة الدفع
                        </Typography>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            {method}
                        </Typography>
                    </div>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Time:
                        </Typography>
                        <Typography
                            component="span"
                            fontSize={14}
                            fontWeight="bold"
                            sx={{
                                display: 'block',
                            }}
                        >
                            الوقت
                        </Typography>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            {time}
                        </Typography>
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", padding: "5px", margin: "10px 0" }}>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Description
                        </Typography>
                        <Typography
                            component="span"
                            fontSize={14}
                            fontWeight="bold"
                            sx={{
                                display: 'block',
                            }}
                        >
                            الوصف
                        </Typography>
                    </div>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            QTY
                        </Typography>
                        <Typography
                            component="span"
                            fontSize={14}
                            fontWeight="bold"
                            sx={{
                                display: 'block',
                            }}
                        >
                            الوصف
                        </Typography>
                    </div>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Price
                        </Typography>
                        <Typography
                            component="span"
                            fontSize={14}
                            fontWeight="bold"
                            sx={{
                                display: 'block',
                            }}
                        >
                            السعر
                        </Typography>
                    </div>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Discount
                        </Typography>
                        <Typography
                            component="span"
                            fontSize={10}
                            fontWeight="bold"
                            sx={{
                                display: 'block',
                            }}
                        >
                            الخصم
                        </Typography>
                    </div>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Vat
                        </Typography>
                        <Typography
                            component="span"
                            fontSize={10}
                            fontWeight="bold"
                            sx={{
                                display: 'block',
                            }}
                        >
                            ضريبة القيمة المضافة
                        </Typography>
                    </div>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Tip
                        </Typography>
                        <Typography
                            component="span"
                            fontSize={10}
                            fontWeight="bold"
                            sx={{
                                display: 'block',
                            }}
                        >
                            البقشيش
                        </Typography>
                    </div>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Total
                        </Typography>
                        <Typography
                            component="span"
                            fontSize={14}
                            fontWeight="bold"
                            sx={{
                                display: 'block',
                            }}
                        >
                            الإجمالي
                        </Typography>
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", backgroundColor: "#F5F5F5", padding: "20px", margin: "10px 0" }}>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            {typeUpdate}
                        </Typography>
                    </div>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            {formattedAmountFinal}
                        </Typography>
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", padding: "5px", margin: "10px 0" }}>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Sub Total:
                        </Typography>
                        <Typography
                            component="span"
                            fontSize={14}
                            fontWeight="bold"
                            sx={{
                                display: 'block',
                            }}
                        >
                            المجموع الفرعي                       </Typography>
                    </div>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            {formattedAmountFinal}
                        </Typography>
                    </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "5px", margin: "10px 0" }}>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Vat Total:
                        </Typography>
                        <Typography
                            component="span"
                            fontSize={14}
                            fontWeight="bold"
                            sx={{
                                display: 'block',
                            }}
                        >
                            إجمالي ضريبة القيمة المضافة
                        </Typography>
                    </div>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            {currencyType} 0.00
                        </Typography>
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", padding: "5px", margin: "10px 0" }}>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Tip Total:
                        </Typography>
                        <Typography
                            component="span"
                            fontSize={14}
                            fontWeight="bold"
                            sx={{
                                display: 'block',
                            }}
                        >
                            إجمالي البقشيش
                        </Typography>
                        <div>
                            <Typography fontSize={"13px"} fontWeight={600}>
                                {currencyType} 0.00
                            </Typography>
                        </div>
                    </div>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            {currencyType} 0.00
                        </Typography>
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", padding: "5px", margin: "10px 0" }}>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            Grand Total:
                        </Typography>
                        <Typography
                            component="span"
                            fontSize={14}
                            fontWeight="bold"
                            sx={{
                                display: 'block',
                            }}
                        >
                            المجموع الكلي
                        </Typography>
                    </div>
                    <div>
                        <Typography fontSize={"13px"} fontWeight={600}>
                            {formattedAmountFinal}
                        </Typography>
                    </div>
                </div>

                <div style={{ padding: "5px", marginLeft: "10px", marginTop: "40px" }}>
                    <Typography fontSize={"13px"} fontWeight={600}>
                        Flyksoft
                    </Typography>
                    <Typography fontSize={"13px"} fontWeight={600}>
                        www.flyksoft.com
                    </Typography>
                </div>
            </div>
        );
    }
);

export default AddBalancePrintCopy;
