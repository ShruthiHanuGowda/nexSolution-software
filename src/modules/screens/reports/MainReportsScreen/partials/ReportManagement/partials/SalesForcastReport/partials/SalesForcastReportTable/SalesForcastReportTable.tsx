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
    Day_of_Week: 'Saturday',
    Number_of_Items: '100',
    With_tax: '500.00',
    No_tax: '0.00',
    Maximum_tax: '150.00',
    Minimum_tax: '60.00',
  },
];

export const SalesForcastReportTable = ({ data }) => {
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
            <TableCell>{t('Day of Week')}</TableCell>
            <TableCell>{t('Number of Items')}</TableCell>
            <TableCell>{t('With tax')}</TableCell>
            <TableCell>{t('No tax')}</TableCell>
            <TableCell>{t('Maximum tax')}</TableCell>
            <TableCell>{t('Minimum tax')}</TableCell>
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
            <TableRow sx={{ cursor: 'pointer' }} key={row.Day_of_Week}>
              <TableCell scope='row'>{row.Day_of_Week}</TableCell>
              <TableCell scope='row'>{row.Number_of_Items}</TableCell>
              <TableCell scope='row'>{row.With_tax}</TableCell>
              <TableCell scope='row'>{row.No_tax}</TableCell>
              <TableCell>{row.Maximum_tax}</TableCell>
              <TableCell>{row.Minimum_tax}</TableCell>
            </TableRow>
          ))} */}

          {data && data.results.length > 0 ? (
            data.results.map((row) => (
              <TableRow sx={{ cursor: 'pointer' }} key={row.weekDay}>
                <TableCell scope='row'>{row.weekDay}</TableCell>
                <TableCell scope='row'>{row.itemCount}</TableCell>
                <TableCell scope='row'>{row.withTax}</TableCell>
                <TableCell scope='row'>{row.noTax}</TableCell>
                <TableCell>{row.maximumTax}</TableCell>
                <TableCell>{row.minimumTax}</TableCell>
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
