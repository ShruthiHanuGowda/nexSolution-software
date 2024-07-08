import { useTranslation } from 'react-i18next';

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
    Sale: '#1',
    Date: 'Apr 7, 2024',
    Customer: 'Maria Danil',
    Payment_Method: 'Cash',
    Processor: 'Gift Card',
    Status: 'Refunded',
    Amount: '285.00',
  },
];

export const PaymentDetailsTable = () => {
  const { t } = useTranslation();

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
            <TableCell>{t('Sale')}</TableCell>
            <TableCell align='left'>{t('Date')}</TableCell>
            <TableCell align='center'>{t('Customer')}</TableCell>
            <TableCell align='center'>{t('Payment Method')}</TableCell>
            <TableCell align='center'>{t('Processor')}</TableCell>
            <TableCell align='center'>{t('Status')}</TableCell>
            <TableCell align='center'>{t('Amount')}</TableCell>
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
            <TableRow sx={{ cursor: 'pointer' }} key={row.Sale}>
              <TableCell scope='row'>{row.Sale}</TableCell>
              <TableCell align='left' scope='row'>
                {row.Date}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Customer}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Payment_Method}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Processor}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Status}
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
