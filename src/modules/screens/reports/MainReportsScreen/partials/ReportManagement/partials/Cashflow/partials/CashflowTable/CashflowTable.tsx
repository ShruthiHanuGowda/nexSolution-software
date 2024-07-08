import { useState } from 'react';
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

export const CashflowTable = () => {
  const { t } = useTranslation();

  const [rows, setRows] = useState([
    {
      Date: 'Apr 13, 2024',
      Incoming_Cashflow: '1800.00',
      Employee_Tips: '0.00',
      Net_Cashflow: '1800.00',
    },
    {
      Date: 'Apr 12, 2024',
      Incoming_Cashflow: '1800.00',
      Employee_Tips: '0.00',
      Net_Cashflow: '1800.00',
    },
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
            <TableCell>{t('Date')}</TableCell>
            <TableCell>{t('Incoming Cashflow')}</TableCell>
            <TableCell>{t('Employee Tips')}</TableCell>
            <TableCell>{t('Net Cashflow')}</TableCell>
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
          {rows.map((row) => (
            <>
              <TableRow sx={{ cursor: 'pointer' }} key={row.Date}>
                <TableCell scope='row'>{row.Date}</TableCell>
                <TableCell scope='row'>{row.Incoming_Cashflow}</TableCell>
                <TableCell scope='row'>{row.Employee_Tips}</TableCell>
                <TableCell scope='row'>{row.Net_Cashflow}</TableCell>
              </TableRow>
            </>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
