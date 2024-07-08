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
    Purchase_Date: '4/12/2024',
    Package_Name: 'Lip Flips',
    Customer: 'Penny Gomez',
    Visits: '1',
    Status: 'Active',
    Expires_On: '8/12/2024',
  },
];

export const PackageSalesTable = () => {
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
            <TableCell align='center'>{t('Package Name')}</TableCell>
            <TableCell align='center'>{t('Customer')}</TableCell>
            <TableCell align='center'>{t('Visits')}</TableCell>
            <TableCell align='center'>{t('Status')}</TableCell>
            <TableCell align='center'>{t('Expires On')}</TableCell>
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
            <TableRow sx={{ cursor: 'pointer' }} key={row.Purchase_Date}>
              <TableCell scope='row'>{row.Purchase_Date}</TableCell>
              <TableCell align='center' scope='row'>
                {row.Package_Name}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Customer}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Visits}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Status}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Expires_On}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
