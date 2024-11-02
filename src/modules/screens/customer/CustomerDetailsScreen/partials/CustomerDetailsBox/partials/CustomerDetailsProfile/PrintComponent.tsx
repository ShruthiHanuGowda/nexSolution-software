// PrintComponent.tsx
import React, { useRef } from 'react';
import ReactToPrint from 'react-to-print';
import InvoiceToPrint from './InvoiceToPrint';

interface Invoice {
    id: string;
    amount: number;
}

interface PrintComponentProps {
    invoice: Invoice;
}

const PrintComponent: React.FC<PrintComponentProps> = ({ invoice }) => {
    const invoiceRef = useRef<HTMLDivElement>(null);

    return (
        <div>
            <ReactToPrint
                trigger={() => <button>Print Invoice</button>}
                content={() => invoiceRef.current}
            />
            <InvoiceToPrint ref={invoiceRef} invoice={invoice} />
        </div>
    );
};

export default PrintComponent;
