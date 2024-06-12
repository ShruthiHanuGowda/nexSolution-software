import { useNavigate } from 'react-router-dom';

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { ROUTES } from '@flyksoft/routes/router';

export const PackagePaymentList = (props) => {
  const Rows = [
    {
      date: 'Feb 22, 2024',
      sale: '#5',
      status: 'success',
      ExpireDate: 'After 3 month',
      PaymentMethod: 'Cash',
      Amount: 'AED 260.00',
    },
  ];
  const navigate = useNavigate();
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
            <TableCell>date</TableCell>
            <TableCell>sale#</TableCell>
            <TableCell>status</TableCell>
            <TableCell>Expire Date</TableCell>
            <TableCell>Payment Method</TableCell>
            <TableCell>Amount</TableCell>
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
          {Rows.map((row, index) => (
            <TableRow
              onClick={() => navigate(ROUTES.PRODUCT_DETAILS.main.href)}
              sx={{
                cursor: 'pointer',
                '& td': {
                  fontWeight: '500',
                },
              }}
              key={index}
            >
              <TableCell scope='row'>{row.date}</TableCell>
              <TableCell>{row.sale}</TableCell>
              <TableCell>{row.status}</TableCell>
              <TableCell>{row.ExpireDate}</TableCell>
              <TableCell>{row.PaymentMethod}</TableCell>
              <TableCell>{row.Amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
