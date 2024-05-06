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
    Day: 'Apr 3,2024',
    Reason: 'Closed',
  },
  {
    Employee: 'Saniya-V',
    Day: 'Apr 4,2024',
    Reason: 'Sick',
  },
];

export const DayOffTable = () => {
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
            <TableCell>Employee</TableCell>
            <TableCell align='center'>Day</TableCell>
            <TableCell align='center'>Reason</TableCell>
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
            <TableRow sx={{ cursor: 'pointer' }} key={row.Employee}>
              <TableCell scope='row'>{row.Employee}</TableCell>
              <TableCell align='center' scope='row'>
                {row.Day}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Reason}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
