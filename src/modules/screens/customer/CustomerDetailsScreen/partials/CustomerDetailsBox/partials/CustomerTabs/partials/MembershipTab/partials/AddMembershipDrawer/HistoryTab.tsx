import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

const HistoryTab = () => {
  const data = [
    { date: 'December 23, 2023', service: 'Skin Care', quantity: 3 },
    { date: 'December 24, 2023', service: 'Nails', quantity: 6 },
    { date: 'December 25, 2023', service: 'Hair Care', quantity: 2 },
  ];
  return (
    <TableContainer
      component={Paper}
      sx={{
        border: (theme) => `1px solid ${theme.palette.grey[400]}`,
        mt: 3,
      }}
    >
      <Table>
        <TableHead
          sx={{
            backgroundColor: 'lightgray',
            height: '40px',
            borderRadius: 5,
            '.MuiTableCell-head ': {
              py: '8px',
            },
          }}
        >
          <TableRow>
            <TableCell style={{ borderBottom: 'none' }}>Date</TableCell>
            <TableCell style={{ borderBottom: 'none' }}>Service</TableCell>
            <TableCell style={{ borderBottom: 'none' }}>Quantity</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((item, index) => (
            <TableRow key={index}>
              <TableCell style={{ borderBottom: 'none' }}>
                {item.date}
              </TableCell>
              <TableCell style={{ borderBottom: 'none' }}>
                {item.service}
              </TableCell>
              <TableCell style={{ borderBottom: 'none' }}>
                {item.quantity}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default HistoryTab;
