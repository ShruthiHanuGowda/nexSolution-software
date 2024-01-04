import Visibility from '@mui/icons-material/Visibility';

import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';

const rows = [
  {
    id: '0',
    Number: '1',
    DoneDate: '29-12-2023',
    FormName: 'Form number 1',
    Status: 'Completed',
    View: <Visibility color='primary' />,
  },
  {
    id: '0',
    Number: '2',
    DoneDate: '29-12-2023',
    FormName: 'Form number 1',
    Status: 'Completed',
    View: <Visibility color='primary' />,
  },
  {
    id: '0',
    Number: '3',
    DoneDate: '29-12-2023',
    FormName: 'Form number 1',
    Status: 'Completed',
    View: <Visibility color='primary' />,
  },
];
export const FormTab = () => {
  return (
    <Box sx={{ pt: 4 }}>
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
              <TableCell>Number</TableCell>
              <TableCell>Done date</TableCell>
              <TableCell>Form Name</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>View</TableCell>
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
            {rows.map((row) => (
              <TableRow sx={{ cursor: 'pointer' }} key={row.id}>
                <TableCell scope='row'>{row.Number}</TableCell>
                <TableCell>{row.DoneDate}</TableCell>
                <TableCell>{row.FormName}</TableCell>
                <TableCell>{row.Status}</TableCell>
                <TableCell>{row.View}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
