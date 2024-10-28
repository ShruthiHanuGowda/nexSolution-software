import { salesReportApiResponse } from 'apis/Report/ReportApi';
import { FC } from 'react';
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
    Services: '1',
    Service_Sales: '50.00',
    Products: '1',
    Product_Sales: '10.00',
    Total: '60.00',
  },
  {
    Employee: 'Tina-Mose',
    Services: '1',
    Service_Sales: '100.00',
    Products: '1',
    Product_Sales: '20.00',
    Total: '120.00',
  },
  {
    Employee: 'Maria-Ela',
    Services: '1',
    Service_Sales: '80.00',
    Products: '1',
    Product_Sales: '15.00',
    Total: '95.00',
  },
];

interface SalesReportTableProps {
  data: salesReportApiResponse;
}
export const SalesReportTable: FC<SalesReportTableProps> = ({ data }) => {
  console.log("sales data", data)
  const { t } = useTranslation();
  return (
    <TableContainer
      component={Paper}
      sx={{
        // padding: '2%',
        maxHeight: '450px',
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
            <TableCell>{t('Employee')}</TableCell>
            <TableCell>{t('Services')}</TableCell>
            <TableCell>{t('Service Sales')}</TableCell>
            <TableCell>{t('Products')}</TableCell>
            <TableCell>{t('Product Sales')}</TableCell>
            <TableCell>{t('Total')}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            // backgroundColor: (theme) => theme.palette.grey[100],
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
          {data.employees.length > 0 ? (
            <>
              {data.employees.map((row) => (
                <TableRow sx={{ cursor: 'pointer' }} key={row.name}>
                  <TableCell scope='row'>{row.name}</TableCell>
                  <TableCell scope='row'>{row.serviceCount}</TableCell>
                  <TableCell>{row.serviceSales}</TableCell>
                  <TableCell>{row.productCount}</TableCell>
                  <TableCell>{row.productSales}</TableCell>
                  <TableCell>{row.total}</TableCell>
                </TableRow>
              ))}
              {/* <TableRow sx={{ cursor: 'pointer' }} key={'row.Employee'}>
                <TableCell
                  sx={{ fontSize: '14px !important', fontWeight: 600 }}
                  colSpan={2}
                  scope='row'
                >
                  Sub Total : {data.currencyType}  {data.subTotal}
                </TableCell>
                <TableCell
                  sx={{ fontSize: '14px !important', fontWeight: 600 }}
                  colSpan={2}
                >
                  Vat Total :  {data.currencyType}  {data.vatTotal}
                </TableCell>
                <TableCell
                  sx={{ fontSize: '14px !important', fontWeight: 600 }}
                  colSpan={1}
                >
                  Grand Total :  {data.currencyType}  {data.grandTotal}
                </TableCell>
                <TableCell>
                  <ShowContainedSvg style={{ width: '20px', height: '20px' }} />
                </TableCell>
              </TableRow> */}
            </>
          ) : (
            <TableRow>
              <TableCell>{t('No sales for the selected period.')}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
