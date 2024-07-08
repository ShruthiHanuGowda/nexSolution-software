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
    Purchase_Date: '4/5/2024',
    Gift_Card: '#1234',
    Owner_Customer: 'Penny Gomez',
    Purchase_Customer: 'Marchella Miller',
    Value: '100.00',
    Sale_Price: '50.00',
  },
];

export const GiftCardSalesTable = () => {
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
            <TableCell>{t('Purchase Date')}</TableCell>
            <TableCell align='center'>{t('Gift Card')}#</TableCell>
            <TableCell align='center'>{t('Owner Customer')}</TableCell>
            <TableCell align='center'>{t('Purchase Customer')}</TableCell>
            <TableCell align='center'>{t('Value')}</TableCell>
            <TableCell align='center'>{t('Sale Price')}</TableCell>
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
            <TableRow sx={{ cursor: 'pointer' }} key={row.Purchase_Customer}>
              <TableCell scope='row'>{row.Purchase_Date}</TableCell>
              <TableCell scope='row'>{row.Gift_Card}</TableCell>
              <TableCell align='center' scope='row'>
                {row.Owner_Customer}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Purchase_Customer}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Value}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Sale_Price}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
