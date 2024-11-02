// InvoiceToPrint.tsx
import React from 'react';

interface Invoice {
    id: string;
    amount: number;
}

interface InvoiceToPrintProps {
    invoice: Invoice;
}

const InvoiceToPrint = React.forwardRef<HTMLDivElement, InvoiceToPrintProps>(
    (props, ref) => {
        return (
            <div ref={ref} style={{ display: 'none' }}>
                <h1>Invoice #{props.invoice.id}</h1>
                <p>Amount: ${props.invoice.amount}</p>
                {/* Add more invoice details as needed */}
            </div>
        );
    }
);

export default InvoiceToPrint;
