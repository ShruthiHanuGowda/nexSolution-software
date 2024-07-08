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
    Employee: 'Saniya-V',
    Sales: '1',
    Avg_Product_Total_Per_Sale: '35.00',
    Avg_Service_Total_Per_Sale: '117.00',
    Avg_of_Products_Per_Sale: '2',
  },
];

export const BusinessInteligenceSalesTable = () => {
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
            <TableCell>{t('Employee')}</TableCell>
            <TableCell align='left'>{t('Sales')}</TableCell>
            <TableCell align='center'>
              {t('Avg Product Total Per Sale')}
            </TableCell>
            <TableCell align='center'>
              {t('Avg Service Total Per Sale')}
            </TableCell>
            <TableCell align='center'>
              {t('Avg of Products Per Sale')}
            </TableCell>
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
            <TableRow sx={{ cursor: 'pointer' }} key={row.Employee}>
              <TableCell scope='row'>{row.Employee}</TableCell>
              <TableCell align='left' scope='row'>
                {row.Sales}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Avg_Product_Total_Per_Sale}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Avg_Service_Total_Per_Sale}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Avg_of_Products_Per_Sale}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
