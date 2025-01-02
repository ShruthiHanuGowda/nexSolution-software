import { useGetInvoiceDetail } from "apis/Invoice/invoiceApi";
import { useGetReceiptOptions } from "apis/settings/receipt/receiptApi";
import { atom, useAtom } from "jotai";
import { SendPrintModal } from "../screens/appointment/MainAppointmentScreen/partials/SendPrintModal";

export const autoPrintInvoiceIdAtom = atom<string | undefined>(undefined);

const AutoPrint = () => {
    const { data: receiptOptions } = useGetReceiptOptions();
    const [invoiceId, setInvoiceId] = useAtom(autoPrintInvoiceIdAtom);

    const { data: invoiceDetails } =
        useGetInvoiceDetail(invoiceId);
    if (!invoiceId || !invoiceDetails || !receiptOptions?.enableAutoPrint) {
        return null;
    }

    console.log('ccc', invoiceDetails)
    return <SendPrintModal open={!!invoiceId} onClose={() => setInvoiceId(undefined)} invoiceDetails={invoiceDetails} />
}

export default AutoPrint;