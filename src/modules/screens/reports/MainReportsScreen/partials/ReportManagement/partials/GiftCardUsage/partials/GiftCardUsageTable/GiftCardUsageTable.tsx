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
    Date: '4/12/2024',
    Sale: '#14',
    Gift_card: '1234',
    Customer: 'Marchella Miller',
    Employee: 'Saniya-V, Tini-Mose',
    Amount: '320.00',
  },
  {
    Date: '4/12/2024',
    Sale: '#18',
    Gift_card: '5237',
    Customer: 'Martin Peter',
    Employee: 'Maria-Ela',
    Amount: '180.00',
  },
];

export const GiftCardUsageTable = ({ data }) => {
  const { t } = useTranslation();
  console.log("gift card data", data)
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
            <TableCell align='center'>{t('Sale')}</TableCell>
            <TableCell align='center'>{t('Gift card')}</TableCell>
            <TableCell align='center'>{t('Customer')}</TableCell>
            <TableCell align='center'>{t('Employee')}</TableCell>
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
          {/* {ROWS.map((row) => (
            <TableRow sx={{ cursor: 'pointer' }} key={row.Date}>
              <TableCell scope='row'>{row.Date}</TableCell>
              <TableCell align='center' scope='row'>
                {row.Sale}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Gift_card}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Customer}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Employee}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Amount}
              </TableCell>
            </TableRow>
          ))} */}
          {data && data.results.length > 0 ? (
            data.results.map((row) => (
              <TableRow sx={{ cursor: 'pointer' }} key={row.date}>
                <TableCell scope='row'>{row.date}</TableCell>
                <TableCell scope='row'>{row.invoiceNumber}</TableCell>
                <TableCell scope='row'>{row.giftCard}</TableCell>
                <TableCell scope='row'>{row.customer}</TableCell>
                <TableCell>{row.employee}</TableCell>
                <TableCell>{row.amount}</TableCell>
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
