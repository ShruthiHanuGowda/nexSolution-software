import {
  Body2,
  Box,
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
    Date: 'Apr 6, 2024',
    Customer: 'Marchella Miller',
    Service_Category: 'Nails',
    Service_Name: 'Manicure',
    Amount: '45.00',
  },
  {
    Date: 'Apr 6, 2024',
    Customer: 'Nastaran Dehghan',
    Service_Category: 'Haircut & Styling',
    Service_Name: 'Hair Color',
    Amount: '255.00',
  },
];

export const ServiceDetailsTableReport = () => {
  return (
    <Box>
      <Body2 mb={3} fontSize={14} fontWeight={600}>
        Service Details
      </Body2>
      <TableContainer component={Paper}>
        <Table aria-label='simple table'>
          <TableHead
            sx={{
              '& th': {
                border: '1px solid #C0C0C0',
                backgroundColor: (theme) => theme.palette.grey[100],
                fontSize: '14px',
                fontWeight: 600,
                color: (theme) => theme.palette.text.primary,
              },
            }}
          >
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Service Category</TableCell>
              <TableCell>Service Name</TableCell>
              <TableCell>Amount</TableCell>
            </TableRow>
          </TableHead>
          <TableBody
            sx={{
              backgroundColor: (theme) => theme.palette.common.white,
              '& tr': {
                '& td': {
                  fontSize: '13px',
                  border: '1px solid #C0C0C0',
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
            {ROWS?.map((row) => (
              <TableRow sx={{ cursor: 'pointer' }} key={row.Date}>
                <TableCell scope='row'>{row.Date}</TableCell>
                <TableCell scope='row'>{row.Customer}</TableCell>
                <TableCell scope='row'>{row.Service_Category}</TableCell>
                <TableCell scope='row'>{row.Service_Name}</TableCell>
                <TableCell scope='row'>{row.Amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
