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

export const PaymentDetailsTable = ({ data }) => {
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
            {/* <TableCell align='center'>{t('Processor')}</TableCell>
            <TableCell align='center'>{t('Status')}</TableCell> */}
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
          {data && data.results.length > 0 ? (
            data.results.map((row) => (
              <TableRow sx={{ cursor: 'pointer' }} key={row.invoiceNumber}>
                <TableCell scope='row'>{row.invoiceNumber}</TableCell>
                <TableCell scope='row'>{row.date}</TableCell>
                <TableCell scope='row'>{row.customer}</TableCell>
                <TableCell scope='row'>{row.paymentMethods.join(', ')}</TableCell>
                <TableCell>{(Math.floor((Number(row?.amount)) * 100) / 100).toFixed(2)}</TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow
              sx={{ cursor: 'pointer', bgcolor: 'transparent' }}
              key={'No products'}
            >
              <TableCell sx={{ border: 'none' }}>{t('No products')}</TableCell>
            </TableRow>
          )}

        </TableBody>
      </Table>
    </TableContainer>
  );
};
