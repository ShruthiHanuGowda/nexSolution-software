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
import { useTranslation } from 'react-i18next';

const ROWS = [
  {
    Employee: 'Saniya-V',
    Day: 'Apr 3,2024',
    Reason: 'Closed',
  },
  {
    Employee: 'Saniya-V',
    Day: 'Apr 4,2024',
    Reason: 'Sick',
  },
];

export const DayOffTable = ({ data }) => {
  const { t } = useTranslation();
  const [resultData, setResultData] = useState([
    ...data.results.map((item) => ({ ...item, show: false })),
  ]);
  console.log("resultDataresultData", resultData)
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
            <TableCell>{t('Employee')}</TableCell>
            <TableCell align='center'>{t('Day')}</TableCell>
            <TableCell align='center'>{t('Reason')}</TableCell>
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
            <TableRow sx={{ cursor: 'pointer' }} key={row.Employee}>
              <TableCell scope='row'>{row.Employee}</TableCell>
              <TableCell align='center' scope='row'>
                {row.Day}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Reason}
              </TableCell>
            </TableRow>
          ))} */}
          {
            resultData && resultData?.length > 0 ? (
              resultData?.map((row) => (
                <TableRow sx={{ cursor: 'pointer' }} key={row?.employee}>
                  <TableCell scope='row'>{row?.employee}</TableCell>
                  <TableCell align='center' scope='row'>
                    {row.day}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row.reason}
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
