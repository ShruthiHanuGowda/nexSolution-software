import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';

const ROWS = [
  {
    Barcode: '136218',
    Date: '4/5/2024',
    Customer: 'Nastaran Dehghan',
    Product_Name: 'shampoo',
    Brand: 'Ogx',
    Qty: '3',
    Amount: '20.00',
  },
];

export const ProductSalesTable = () => {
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
            <TableCell>Barcode</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Customer</TableCell>
            <TableCell>Product Name</TableCell>
            <TableCell>Brand</TableCell>
            <TableCell>Qty</TableCell>
            <TableCell>Amount</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            backgroundColor: (theme) => theme.palette.common.white,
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
          {ROWS.map((row) => (
            <TableRow sx={{ cursor: 'pointer' }} key={row.Barcode}>
              <TableCell scope='row'>{row.Barcode}</TableCell>
              <TableCell scope='row'>{row.Date}</TableCell>
              <TableCell scope='row'>{row.Customer}</TableCell>
              <TableCell scope='row'>{row.Product_Name}</TableCell>
              <TableCell>{row.Brand}</TableCell>
              <TableCell>{row.Qty}</TableCell>
              <TableCell scope='row'>{row.Amount}</TableCell>
            </TableRow>
          ))}
          <TableRow
            sx={{ cursor: 'pointer', borderRadius: '0px' }}
            key={'row.Employee'}
          >
            <TableCell
              sx={{
                fontSize: '14px !important',
                fontWeight: 600,
              }}
              colSpan={7}
              scope='row'
            >
              Total : AED 00.00
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};
