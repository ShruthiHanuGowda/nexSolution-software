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
            <TableCell>{t('Date')}</TableCell>
            <TableCell>{t('In-House-New')}</TableCell>
            <TableCell>{t('In-House-Returning')}</TableCell>
            <TableCell>{t('Online-New')}</TableCell>
            <TableCell>{t('Online-Returning')}</TableCell>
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
              {/* {data.employees.map((row) => ( */}
              <TableRow sx={{ cursor: 'pointer' }} key={"name"}>
                <TableCell scope='row'>{"Date"}</TableCell>
                <TableCell scope='row'>{"In-House-New"}</TableCell>
                <TableCell>
                  {'In-House-Returning'}
                </TableCell>
                <TableCell>{'Online-New'}</TableCell>
                <TableCell>
                  {'Online-Returning'}
                </TableCell>
              </TableRow>
              {/* ))} */}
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
