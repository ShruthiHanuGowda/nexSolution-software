import { useParams } from 'react-router-dom';
import { useGetFilteredHistoryAppointment } from 'apis/Customer/customerApi';

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
const rows = [
  {
    id: '0',
    idNumber: '1',
    CheckoutDate: '16-11-2023',
    Status: 'Close',
    Employee: 'Jenny Cooper',
    Service: 'Manicure',
    InvoiceNo: '10-25',
    Price: '250.00 AED',
    TotalAmount: '250.00 AED',
  },
  {
    id: '1',
    idNumber: '2',
    CheckoutDate: '16-11-2023',
    Status: 'Close',
    Employee: 'Jenny Cooper',
    Service: 'Manicure',
    InvoiceNo: '10-25',
    Price: '250.00 AED',
    TotalAmount: '250.00 AED',
  },
  {
    id: '2',
    idNumber: '3',
    CheckoutDate: '16-11-2023',
    Status: 'Close',
    Employee: 'Jenny Cooper',
    Service: 'Manicure',
    InvoiceNo: '10-25',
    Price: '250.00 AED',
    TotalAmount: '250.00 AED',
  },
  {
    id: '3',
    idNumber: '4',
    CheckoutDate: '16-11-2023',
    Status: 'Close',
    Employee: 'Jenny Cooper',
    Service: 'Manicure',
    InvoiceNo: '10-25',
    Price: '250.00 AED',
    TotalAmount: '250.00 AED',
  },
];
export const AppointmentTab = () => {
  const { id } = useParams();
  const { data: customerAppointments } = useGetFilteredHistoryAppointment(
    BRANCH_ID,
    id
  );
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
            <TableCell>ID</TableCell>
            <TableCell>Checkout Date</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Employee</TableCell>
            <TableCell>Service</TableCell>
            <TableCell>Invoice no</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Total Amount</TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            backgroundColor: (theme) => theme.palette.grey[100],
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
          {customerAppointments?.results?.map((row) => (
            <TableRow sx={{ cursor: 'pointer' }} key={row.id}>
              <TableCell scope='row'>{row.idNumber}</TableCell>
              <TableCell>{row.CheckoutDate}</TableCell>
              <TableCell>{row.Status}</TableCell>
              <TableCell>{row.Employee}</TableCell>
              <TableCell>{row.Service}</TableCell>
              <TableCell>{row.InvoiceNo}</TableCell>
              <TableCell>{row.Price}</TableCell>
              <TableCell>{row.TotalAmount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
