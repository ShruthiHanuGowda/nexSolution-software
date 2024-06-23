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


export const ProductTable = ({ data }: any) => {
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
            {data.map((row: any) => (
              <TableRow sx={{ cursor: 'pointer' }} key={row.Product}>
                <TableCell scope='row'>{row.product}</TableCell>
                <TableCell scope='row'>{row.stock}</TableCell>
                <TableCell scope='row'>{row.costValue}</TableCell>
                <TableCell scope='row'>{row.retailValue}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
