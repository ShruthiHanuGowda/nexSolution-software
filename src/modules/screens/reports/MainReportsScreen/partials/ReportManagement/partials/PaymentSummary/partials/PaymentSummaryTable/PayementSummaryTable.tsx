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

export const PaymentSummaryTable = ({ data }) => {
  const { t } = useTranslation();
  const [resultData, setResultData] = useState([
    ...data.results.map((item) => ({ ...item, show: false })),
  ]);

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
            <TableCell>{t('Payment Method')}</TableCell>
            <TableCell align='left'>{t('Payments')}</TableCell>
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
            <TableRow sx={{ cursor: 'pointer' }} key={row.Payment_Method}>
              <TableCell scope='row'>{row.Payment_Method}</TableCell>
              <TableCell align='left' scope='row'>
                {row.Payments}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Amount}
              </TableCell>
            </TableRow>
          ))} */}
          {
            resultData && resultData?.length > 0 ? (
              resultData?.map((row) => (
                <TableRow sx={{ cursor: 'pointer' }} key={row?.name}>
                  <TableCell scope='row'>{row?.name}</TableCell>
                  <TableCell align='center' scope='row'>
                    {row.count}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row.amount}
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
