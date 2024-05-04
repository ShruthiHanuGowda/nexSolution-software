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
    Service_ID: '12-59',
    Customer: 'Nastaran Dehghan',
    Service_Name: 'Haircut',
    Date_Closed: '02/03/2024',
    Time_Closed: '5:00 PM',
    Amount: '60.00',
  },
];

export const ServiceSalesTable = () => {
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
            <TableRow sx={{ cursor: 'pointer' }} key={row.Service_ID}>
              <TableCell scope='row'>{row.Service_ID}</TableCell>
              <TableCell scope='row'>{row.Customer}</TableCell>
              <TableCell scope='row'>{row.Service_Name}</TableCell>
              <TableCell>{row.Date_Closed}</TableCell>
              <TableCell>{row.Time_Closed}</TableCell>
              <TableCell>{row.Amount}</TableCell>
            </TableRow>
          ))}
          <TableRow sx={{ cursor: 'pointer' }} key={'row.Employee'}>
            <TableCell
              sx={{ fontSize: '14px !important', fontWeight: 600 }}
              colSpan={6}
              scope='row'
            >
              Total : AED 60.00
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};
