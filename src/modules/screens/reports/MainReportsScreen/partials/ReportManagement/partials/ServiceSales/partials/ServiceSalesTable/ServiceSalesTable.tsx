import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { serviceSalesReportResponse } from 'apis/Report/ReportApi';
import { FC } from 'react';
const ROWS = [
  {
    Service_ID: '12-59',
    Customer: 'Nastaran Dehghan',
    Service_Name: 'Haircut',
    Date_Closed: '02/03/2024',
    Time_Closed: '5:00 PM',
    Amount: '60.00',
  },
];


interface ServiceSalesTableProps {
  data: serviceSalesReportResponse
}
export const ServiceSalesTable: FC<ServiceSalesTableProps> = ({ data }) => {
  return (
    <TableContainer component={Paper}
      sx={{
        // padding: '2%',
        maxHeight: '350px',
        overflow: 'auto',
        mb: '16px',
        bgcolor: 'transparent'

      }}
    >
      <Table aria-label='simple table' sx={{
        textAlign: "center",
        position: "relative",
        borderCollapse: "separated",
        width: "100%",
      }}>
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
              boxShadow: ' 0px 5px 13px -3px rgba(0,0,0,0.75)'
            },
          }}
        >
          <TableRow>
            <TableCell>Service ID</TableCell>
            <TableCell>Customer</TableCell>
            <TableCell>Service Name</TableCell>
            <TableCell>Date Closed</TableCell>
            <TableCell>Time Closed</TableCell>
            <TableCell>Amount</TableCell>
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
          {data.results.map((row) => (
            <TableRow sx={{ cursor: 'pointer' }} key={row.code}>
              <TableCell scope='row'>{row.code}</TableCell>
              <TableCell scope='row'>{row.customer}</TableCell>
              <TableCell scope='row'>{row.service}</TableCell>
              <TableCell>{row.date}</TableCell>
              <TableCell>{row.time}</TableCell>
              <TableCell>{row.amount}</TableCell>
            </TableRow>
          ))}
          <TableRow sx={{ cursor: 'pointer' }} key={'row.Employee'}>
            <TableCell
              sx={{ fontSize: '14px !important', fontWeight: 600 }}
              colSpan={6}
              scope='row'
            >
              Total : {data.currencyType} {data.total}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};
