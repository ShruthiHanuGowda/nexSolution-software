import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { productSalesReportResponse } from 'apis/Report/ReportApi';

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
    Barcode: '136218',
    Date: '4/5/2024',
    Customer: 'Nastaran Dehghan',
    Product_Name: 'shampoo',
    Brand: 'Ogx',
    Qty: '3',
    Amount: '20.00',
  },
];

interface ProductSalesTableProps {
  data: productSalesReportResponse;
}

export const ProductSalesTable: FC<ProductSalesTableProps> = ({ data }) => {
  const { t } = useTranslation();
  return (
    <TableContainer
      component={Paper}
      sx={{
        // padding: '2%',
        // maxHeight: '500px',s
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
            <TableCell>{t('Date')}</TableCell>
            <TableCell>{t('Customer')}</TableCell>
            <TableCell>{t('Product Name')}</TableCell>
            <TableCell>{t('Brand')}</TableCell>
            <TableCell>{t('QTY')}</TableCell>
            <TableCell>{t('Amount')}</TableCell>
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
          {data.results.length > 0 ? (
            <>
              {data.results.map((row) => (
                <TableRow sx={{ cursor: 'pointer' }} key={row.barcode}>
                  <TableCell scope='row'>{row.barcode}</TableCell>
                  <TableCell scope='row'>{row.date}</TableCell>
                  <TableCell scope='row'>{row.customer}</TableCell>
                  <TableCell scope='row'>{row.product}</TableCell>
                  <TableCell>{row.brand}</TableCell>
                  <TableCell>{row.quantity}</TableCell>
                  <TableCell scope='row'>{row.amount}</TableCell>
                </TableRow>
              ))}
              <TableRow
                sx={{ cursor: 'pointer', borderRadius: '0px' }}
                key={'row.Employee'}
              >
                <TableCell
                  sx={{
                    fontSize: '14px !important',
                    fontWeight: 600,
                  }}
                  colSpan={7}
                  scope='row'
                >
                  Total : {data.currencyType} {data.total}
                </TableCell>
              </TableRow>
            </>
          ) : (
            <TableRow sx={{ cursor: 'pointer' }} key={'no pro'}>
              <TableCell scope='row' colSpan={8} sx={{ border: 'none' }}>
                {t('No product has been sale in the selected period.')}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
