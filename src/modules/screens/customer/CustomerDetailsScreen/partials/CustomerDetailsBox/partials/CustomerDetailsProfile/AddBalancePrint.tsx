import { forwardRef } from "react";

interface AddBalancePrintProps {
    amount: number | null;
    method: "creditCard" | "cash" | "cheque";
    type: "payable" | "receiveable";
}

// Use forwardRef to pass the ref to the div element
export const AddBalancePrint = forwardRef<HTMLDivElement, AddBalancePrintProps>(({ amount, method, type }, ref) => {
    return (
        <div ref={ref} style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        <th style={{ border: "1px solid #000", padding: "10px", textAlign: "left", backgroundColor: '#fff' }}>Invoice To</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style={{ backgroundColor: '#fff' }}>
                        <td style={{ border: "1px solid #000", padding: "10px" }}><strong>Paid Amount:</strong> {amount}</td>
                    </tr>
                    <tr style={{ backgroundColor: '#f2f2f2' }}>
                        <td style={{ border: "1px solid #000", padding: "10px" }}><strong>Payment Method:</strong> {method}</td>
                    </tr>
                    <tr style={{ backgroundColor: '#fff' }}>
                        <td style={{ border: "1px solid #000", padding: "10px" }}><strong>Transaction Type:</strong> {type}</td>
                    </tr>
                    {/* <tr style={{ backgroundColor: '#f2f2f2' }}>
                        <td style={{ border: "1px solid #000", padding: "10px" }}>Additional Detail 1</td>
                    </tr>
                    <tr style={{ backgroundColor: '#fff' }}>
                        <td style={{ border: "1px solid #000", padding: "10px" }}>Additional Detail 2</td>
                    </tr> */}
                </tbody>
            </table>
        </div>
    );
});
