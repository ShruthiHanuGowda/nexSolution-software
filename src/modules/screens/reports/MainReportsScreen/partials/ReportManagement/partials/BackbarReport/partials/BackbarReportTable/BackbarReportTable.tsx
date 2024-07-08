import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { backbarReportResponse } from 'apis/Report/ReportApi';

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
    Barcode: '185462',
    Product_Name: 'shampoo',
    Category: 'Haircare',
    Brand: 'Ogx',
    Qty: '10',
    Business_Cost: '180.00',
    Total: '1800.00',
  },
];

interface BackbarReportTableProps {
  data: backbarReportResponse;
}
export const BackbarReportTable: FC<BackbarReportTableProps> = ({ data }) => {
  const { t } = useTranslation();

  return (
    <TableContainer
      component={Paper}
      sx={{
        // padding: '2%',
        // maxHeight: '500px',
        overflow: 'auto',
        mb: '16px',
        bgcolor: 'transparent',
      }}
    >
      <Table
        aria-label='simple table'
        sx={{
          textAlign: 'center',
          position: 'relative',
          borderCollapse: 'separated',
          width: '100%',
        }}
      >
        <TableHead
          sx={{
            '& th': {
              backgroundColor: (theme) => theme.palette.grey[100],
              fontSize: '14px',
              fontWeight: 600,
              color: (theme) => theme.palette.text.primary,
              top: '0px',
              position: 'sticky',
              background: 'white',
              boxShadow: ' 0px 5px 13px -3px rgba(0,0,0,0.75)',
            },
          }}
        >
          <TableRow>
            <TableCell>{t('Barcode')}</TableCell>
            <TableCell>{t('Product Name')}</TableCell>
            <TableCell>{t('Category')}</TableCell>
            <TableCell>{t('Brand')}</TableCell>
            <TableCell>{t('Qty')}</TableCell>
            <TableCell>{t('Business Cost')}</TableCell>
            <TableCell>{t('Total')}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            // backgroundColor: (theme) => theme.palette.common.white,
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
            '& tr:nth-of-type(even)': {
              backgroundColor: (theme) => theme.palette.common.white,
            },
          }}
        >
          {data && data.results.length > 0 ? (
            data.results.map((row) => (
              <TableRow sx={{ cursor: 'pointer' }} key={row.barcode}>
                <TableCell scope='row'>{row.barcode}</TableCell>
                <TableCell scope='row'>{row.productName}</TableCell>
                <TableCell scope='row'>{row.categoryName}</TableCell>
                <TableCell scope='row'>{row.brandName}</TableCell>
                <TableCell>{row.quantity}</TableCell>
                <TableCell>{row.businessCost}</TableCell>
                <TableCell>{row.total}</TableCell>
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
