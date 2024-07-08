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
    Date: '4/5/2024',
    Service_Product: 'Hair Coloring',
    Qty: '-',
    Customer: 'Maria Danil',
    Employee: 'Saniya-V',
    Amount_Paid: '208.00',
    Refund: '205.00',
  },
];

export const RefundTable = () => {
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
            <TableCell>{t('Date')}</TableCell>
            <TableCell align='left'>{t('Service/Product')}</TableCell>
            <TableCell align='center'>{t('Qty')}</TableCell>
            <TableCell align='center'>{t('Customer')}</TableCell>
            <TableCell align='center'>{t('Employee')}</TableCell>
            <TableCell align='center'>{t('Amount Paid')}</TableCell>
            <TableCell align='center'>{t('Refund')}</TableCell>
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
            <TableRow sx={{ cursor: 'pointer' }} key={row.Date}>
              <TableCell scope='row'>{row.Date}</TableCell>
              <TableCell align='left' scope='row'>
                {row.Service_Product}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Qty}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Customer}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Employee}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Amount_Paid}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Refund}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
