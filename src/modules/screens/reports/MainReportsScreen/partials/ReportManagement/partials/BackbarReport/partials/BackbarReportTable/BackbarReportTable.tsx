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
    Barcode: '185462',
    Product_Name: 'shampoo',
    Category: 'Haircare',
    Brand: 'Ogx',
    Qty: '10',
    Business_Cost: '180.00',
    Total: '1800.00',
  },
];

export const BackbarReportTable = () => {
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
            <TableCell>Product Name</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Brand</TableCell>
            <TableCell>Qty</TableCell>
            <TableCell>Business Cost</TableCell>
            <TableCell>Total</TableCell>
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
              <TableCell scope='row'>{row.Product_Name}</TableCell>
              <TableCell scope='row'>{row.Category}</TableCell>
              <TableCell scope='row'>{row.Brand}</TableCell>
              <TableCell>{row.Qty}</TableCell>
              <TableCell>{row.Business_Cost}</TableCell>
              <TableCell>{row.Total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
