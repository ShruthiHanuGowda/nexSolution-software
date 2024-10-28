import {
  Body2,
  Box,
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
    Date: 'Apr 6, 2024',
    Customer: 'Marchella Miller',
    Product_Name: 'Dyeing Shampoo',
    Qty: '1',
    Amount: '100.00',
  },
  {
    Date: 'Apr 6, 2024',
    Customer: 'Nastaran Dehghan',
    Product_Name: 'Hair Mask',
    Qty: '1',
    Amount: '40.00',
  },
  {
    Date: 'Apr 6, 2024',
    Customer: 'Karen Rivera',
    Product_Name: 'Nail Polish',
    Qty: '1',
    Amount: '10.00',
  },
];

export const PrductDetailsTableReport = () => {
  return (
    <Box>
      <Body2 mb={3} fontSize={14} fontWeight={600}>
        Product Details
      </Body2>
      <TableContainer component={Paper}>
        <Table aria-label='simple table'>
          <TableHead
            sx={{
              '& th': {
                border: '1px solid #C0C0C0',
                backgroundColor: (theme) => theme.palette.grey[100],
                fontSize: '14px',
                fontWeight: 600,
                color: (theme) => theme.palette.text.primary,
              },
            }}
          >
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Product Name</TableCell>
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
                  border: '1px solid #C0C0C0',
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
            {ROWS?.map((row) => (
              <TableRow sx={{ cursor: 'pointer' }} key={row.Date}>
                <TableCell scope='row'>{row.Date}</TableCell>
                <TableCell scope='row'>{row.Customer}</TableCell>
                <TableCell scope='row'>{row.Product_Name}</TableCell>
                <TableCell scope='row'>{row.Qty}</TableCell>
                <TableCell scope='row'>{row.Amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
