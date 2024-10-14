import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { giftCardSalesReportResponse } from 'apis/Report/ReportApi';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';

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

interface giftCardSalesTableProps {
  data: giftCardSalesReportResponse
}

export const GiftCardSalesTable: FC<giftCardSalesTableProps> = ({ data }) => {
  console.log("gift card data", data.results)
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
          {data.results.length > 0 ? (
            <>
              {data.results.map((row) => {
                const formattedDate = new Date(row.purchaseDate).toISOString().split('T')[0];
                console.log("formattedDate", formattedDate)
                return (
                  <TableRow sx={{ cursor: 'pointer' }} key={row.customer.firstName}>
                    <TableCell scope='row'>{formattedDate}</TableCell>
                    <TableCell scope='row'>{row.code}</TableCell>
                    <TableCell align='center' scope='row'>
                      {row.customer.firstName}  {row.customer.lastName}
                    </TableCell>
                    <TableCell align='center' scope='row'>
                      {row.purchaseBy.firstName}    {row.purchaseBy.lastName}
                    </TableCell>
                    <TableCell align='center' scope='row'>
                      {row.balance}
                    </TableCell>
                    <TableCell align='center' scope='row'>
                      {row.price}
                    </TableCell>
                  </TableRow>
                )
              })}
            </>
          ) : (
            <TableRow>
              <TableCell>{t('No gift cards for the selected period.')}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
