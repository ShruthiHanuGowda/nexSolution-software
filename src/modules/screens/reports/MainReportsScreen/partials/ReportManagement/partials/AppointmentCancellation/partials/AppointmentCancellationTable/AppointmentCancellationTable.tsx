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

// const ROWS = [
//   {
//     Date: '4/5/2024',
//     Customer: 'Marchella Miller',
//     Phone_Number: '09716584201',
//     employee: 'Saniya-V',
//     Type: 'Normal',
//     Canceled_On: '4/5/2024',
//     Next_appointment: '4/5/2024',
//   },
// ];

export const AppointmentCancellationTable = ({ data }) => {
  console.log("dataaaaaaa", data?.results)
  const { t } = useTranslation();
  const [resultData, setResultData] = useState([
    ...data?.results?.map((item) => ({ ...item, show: false })),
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
            <TableCell>{t('Customer')}</TableCell>
            <TableCell>{t('Phone Number')}</TableCell>
            <TableCell>{t('employee(s)')}</TableCell>
            <TableCell>{t('Type')}</TableCell>
            <TableCell>{t('Canceled On')}</TableCell>
            <TableCell>{t('Next appointment')}</TableCell>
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
              <TableCell scope='row'>{row.Customer}</TableCell>
              <TableCell scope='row'>{row.Phone_Number}</TableCell>
              <TableCell scope='row'>{row.employee}</TableCell>
              <TableCell>{row.Type}</TableCell>
              <TableCell>{row.Canceled_On}</TableCell>
              <TableCell scope='row'>{row.Next_appointment}</TableCell>
            </TableRow>
          ))} */}

          {
            resultData && resultData?.length > 0 ? (
              resultData?.map((row) => (
                <TableRow sx={{ cursor: 'pointer' }} key={row?.purchaseDate}>
                  <TableCell scope='row'>{row?.date.split('T')[0]}</TableCell>
                  <TableCell align='center' scope='row'>
                    {row?.customer}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row?.customerPhone}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row?.employees?.map((employee, index) => (
                      <div key={index}>{employee}</div>
                    ))}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row.type}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row.canceledOn}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row.nextAppontment}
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
