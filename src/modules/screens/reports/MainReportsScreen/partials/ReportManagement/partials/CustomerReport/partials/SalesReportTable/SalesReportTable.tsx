import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { salesReportApiResponse } from 'apis/Report/ReportApi';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';

interface SalesReportTableProps {
  data: salesReportApiResponse;
}
export const SalesReportTable: FC<SalesReportTableProps> = ({ data }) => {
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
            <TableCell>{t('Customer Since')}</TableCell>
            <TableCell>{t('Last Visit')}</TableCell>
            <TableCell>{t('Name')}</TableCell>
            <TableCell>{t('Membership')}</TableCell>
            <TableCell>{t('Email')}</TableCell>
            <TableCell>{t('Mobile')}</TableCell>
            <TableCell>{t('Referred By')}</TableCell>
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
            // <>
            //   {data.employees.map((row) => (
            //     <TableRow sx={{ cursor: 'pointer' }} key={row.name}>
            //       <TableCell scope='row'>{row.name}</TableCell>
            //       <TableCell scope='row'>{row.serviceCount}</TableCell>
            //       <TableCell>
            //         {/* {row.serviceSales} */}
            //         {(Math.floor((Number(row?.serviceSales)) * 100) / 100).toFixed(2)}
            //       </TableCell>
            //       <TableCell>{row.productCount}</TableCell>
            //       <TableCell>
            //         {/* {row.productSales} */}
            //         {(Math.floor((Number(row?.productSales)) * 100) / 100).toFixed(2)}
            //       </TableCell>
            //       <TableCell>
            //         {/* {row.total} */}
            //         {(Math.floor((Number(row?.total)) * 100) / 100).toFixed(2)}
            //       </TableCell>
            //     </TableRow>
            //   ))}
            // </>
            <>
              <TableRow sx={{ cursor: 'pointer' }}>
                <TableCell scope='row'>{"Customer Since"}</TableCell>
                <TableCell scope='row'>{"Last Visit"}</TableCell>
                <TableCell>
                  {"Name"}
                </TableCell>
                <TableCell>
                  {"Membership"}
                </TableCell>
                <TableCell>
                  {"Email"}
                </TableCell>
                <TableCell>
                  {"Mobile"}
                </TableCell>
                <TableCell>
                  {"Referred By"}
                </TableCell>
              </TableRow>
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
