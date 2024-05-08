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
    Payment_Method: 'Cash',
    Payments: '5',
    Amount: '285.00',
  },
  {
    Payment_Method: 'Credit card',
    Payments: '15',
    Amount: '1230.00',
  },
];

export const PaymentSummaryTable = () => {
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
            <TableCell>Payment Method</TableCell>
            <TableCell align='left'>Payments#</TableCell>
            <TableCell align='center'>Amount</TableCell>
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
            <TableRow sx={{ cursor: 'pointer' }} key={row.Payment_Method}>
              <TableCell scope='row'>{row.Payment_Method}</TableCell>
              <TableCell align='left' scope='row'>
                {row.Payments}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Amount}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
