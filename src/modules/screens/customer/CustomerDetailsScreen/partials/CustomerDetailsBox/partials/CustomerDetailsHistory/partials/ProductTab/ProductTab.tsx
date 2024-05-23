import { useParams } from 'react-router-dom';
import { useGetFilteredHistoryProduct } from 'apis/Customer/customerApi';
import { formatDate } from 'helpers/date';

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';

export const ProductTab = () => {
  const { id } = useParams();
  const { data: customerProducts, isLoading } =
    useGetFilteredHistoryProduct(id);

  if (isLoading) {
    return <Loading />;
  }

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
            {/* <TableCell>Branch Name</TableCell> */}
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
          {customerProducts?.results?.map((row) => (
            <TableRow sx={{ cursor: 'pointer' }} key={row.id}>
              <TableCell scope='row'>{formatDate(row.purchaseDate)}</TableCell>
              {/* <TableCell>-</TableCell> */}
              <TableCell>{row.barcode}</TableCell>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.invoiceNumber}</TableCell>
              <TableCell>{row.quantity}</TableCell>
              <TableCell>
                {row.currencyType} {row.price}
              </TableCell>
              <TableCell>
                {row.currencyType} {row.total}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
