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

export const PackageSalesTable = ({ data }) => {
  console.log("dataaaaaaa", data?.results)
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
          {
            resultData && resultData?.length > 0 ? (
              resultData?.map((row) => (
                <TableRow sx={{ cursor: 'pointer' }} key={row?.purchaseDate}>
                  <TableCell scope='row'>{row?.purchaseDate.split('T')[0]}</TableCell>
                  <TableCell align='center' scope='row'>
                    {row.package}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row.customer}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row.visits}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row.status}
                  </TableCell>
                  <TableCell align='center' scope='row'>
                    {row.expiresOn}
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
