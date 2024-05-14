import {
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
    Product: 'Gold Lust Shampoo',
    Stock: '45',
    Cost_Value: '995.00',
    Retail_Value: '1550.00',
  },
  {
    Product: 'Bright Blonde Conditioner',
    Stock: '25',
    Cost_Value: '885.00',
    Retail_Value: '9900.99',
  },
];

export const ProductTable = () => {
  return (
    <Box>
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
              <TableCell>Product</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Cost Value</TableCell>
              <TableCell>Retail Value</TableCell>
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
            {ROWS.map((row) => (
              <TableRow sx={{ cursor: 'pointer' }} key={row.Product}>
                <TableCell scope='row'>{row.Product}</TableCell>
                <TableCell scope='row'>{row.Stock}</TableCell>
                <TableCell scope='row'>{row.Cost_Value}</TableCell>
                <TableCell scope='row'>{row.Retail_Value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
