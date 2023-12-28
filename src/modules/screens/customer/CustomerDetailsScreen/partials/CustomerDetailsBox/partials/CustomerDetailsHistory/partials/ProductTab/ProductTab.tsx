import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
const rows = [
  {
    id: '0',
    PurchaseDate: '16-11-2023',
    BranchName: 'Beautiful Minds Salon',
    Barcode: '32876592',
    Product: 'Shampoo',
    InvoiceNo: '10-25',
    Qty: '1',
    Price: '250.00 AED',
    TotalAmount: '250.00 AED',
  },
  {
    id: '1',
    PurchaseDate: '16-11-2023',
    BranchName: 'Beautiful Minds Salon',
    Barcode: '32876592',
    Product: 'Shampoo',
    InvoiceNo: '10-25',
    Qty: '1',
    Price: '250.00 AED',
    TotalAmount: '250.00 AED',
  },
  {
    id: '2',
    PurchaseDate: '16-11-2023',
    BranchName: 'Beautiful Minds Salon',
    Barcode: '32876592',
    Product: 'Shampoo',
    InvoiceNo: '10-25',
    Qty: '1',
    Price: '250.00 AED',
    TotalAmount: '250.00 AED',
  },
  {
    id: '3',
    PurchaseDate: '16-11-2023',
    BranchName: 'Beautiful Minds Salon',
    Barcode: '32876592',
    Product: 'Shampoo',
    InvoiceNo: '10-25',
    Qty: '1',
    Price: '250.00 AED',
    TotalAmount: '250.00 AED',
  },
];
export const ProductTab = () => {
  return (
    <TableContainer component={Paper}>
      <Table aria-label='simple table'>
        <TableHead
          sx={{
            '& th': {
              backgroundColor: (theme) => theme.palette.grey[100],
              fontSize: '14px',
              fontWeight: 600,
              color: (theme) => theme.palette.text.primary,
            },
          }}
        >
          <TableRow>
            <TableCell>Purchase Date</TableCell>
            <TableCell>Branch Name</TableCell>
            <TableCell>Barcode</TableCell>
            <TableCell>Product</TableCell>
            <TableCell>Invoice no</TableCell>
            <TableCell>Qty</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Total Amount</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            backgroundColor: (theme) => theme.palette.grey[100],
            '& tr': {
              '& td': {
                fontSize: '13px',
              },
            },
            '& th': {
              fontSize: '16px',
              fontWeight: '500',
              color: (theme) => theme.palette.common.black,
            },
            borderRadius: '0',
            '& tr:nth-of-type(odd)': {
              backgroundColor: (theme) => theme.palette.common.white,
            },
          }}
        >
          {rows.map((row) => (
            <TableRow sx={{ cursor: 'pointer' }} key={row.id}>
              <TableCell scope='row'>{row.PurchaseDate}</TableCell>
              <TableCell>{row.BranchName}</TableCell>
              <TableCell>{row.Barcode}</TableCell>
              <TableCell>{row.Product}</TableCell>
              <TableCell>{row.InvoiceNo}</TableCell>
              <TableCell>{row.Qty}</TableCell>
              <TableCell>{row.Price}</TableCell>
              <TableCell>{row.TotalAmount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
