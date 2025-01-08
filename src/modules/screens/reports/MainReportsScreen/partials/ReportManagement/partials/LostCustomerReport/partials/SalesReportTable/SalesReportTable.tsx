import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { lostCustomerReportApiResponse } from 'apis/Report/ReportApi';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';

interface SalesReportTableProps {
  data: lostCustomerReportApiResponse;
}
export const SalesReportTable: FC<SalesReportTableProps> = ({ data }) => {
  const { t } = useTranslation();
  console.log("data", data)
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
            <TableCell>{t('Name')}</TableCell>
            <TableCell>{t('Phone')}</TableCell>
            <TableCell>{t('Email')}</TableCell>
            <TableCell>{t('Last Visit')}</TableCell>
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
          {data?.results?.length > 0 ? (
            <>
              {data.results?.map((row) => (
                <TableRow sx={{ cursor: 'pointer' }} key={row.name}>
                  <TableCell scope='row'>{row.name}</TableCell>
                  <TableCell scope='row'>{row.phone}</TableCell>
                  <TableCell>{row.email}</TableCell>
                  <TableCell>{row.lastVisit}</TableCell>
                </TableRow>
              ))}
            </>
            // <>
            //   <TableRow sx={{ cursor: 'pointer' }}>
            //     <TableCell>
            //       {"Name"}
            //     </TableCell>
            //     <TableCell>
            //       {"Phone"}
            //     </TableCell>
            //     <TableCell>
            //       {"Email"}
            //     </TableCell>
            //     <TableCell>
            //       {"Last Visit"}
            //     </TableCell>
            //   </TableRow>
            // </>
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
