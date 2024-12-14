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
import { useState } from 'react';

export const RefundTable = ({ data }) => {
  const { t } = useTranslation();
  const [resultData, setResultData] = useState([
    ...data.results.map((item) => ({ ...item, show: false })),
  ]);

  console.log("resultData", resultData)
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
          {/* {ROWS.map((row) => (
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
          ))} */}

          {
            resultData && resultData?.length > 0 ? (
              resultData?.map((row) => (
                <TableRow sx={{ cursor: 'pointer' }} key={row?.date}>
                  <TableCell scope='row'>{row?.date?.split('T')[0]}</TableCell>
                  <TableCell align='center' scope='row'>
                    {row.name}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row.quantity}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row.customer}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row.employee}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row.amountPaid}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row.refund}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow
                sx={{ cursor: 'pointer', bgcolor: 'transparent' }}
                key={'No products'}
              >
                <TableCell sx={{ border: 'none' }}>
                  No products in stock in the selected period.
                </TableCell>
              </TableRow>
            )
          }
        </TableBody>
      </Table>
    </TableContainer>
  );
};
