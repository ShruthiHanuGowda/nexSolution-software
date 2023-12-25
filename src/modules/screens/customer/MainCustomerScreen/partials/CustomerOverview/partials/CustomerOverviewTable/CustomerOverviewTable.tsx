import Visibility from '@mui/icons-material/Visibility';

import {
  ButtonBase,
  Caption,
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
    idNumber: 'Saniya-V',
    name: '11 Nov 2023 ',
    phoneNumber: '17 h 25 min',
    Email: '10',
    Membership: 'test4',
  },
  {
    id: '1',
    idNumber: 'Saniya-V',
    name: '11 Nov 2023 ',
    phoneNumber: '17 h 25 min',
    Email: '10',
    Membership: 'test4',
  },
  {
    id: '1',
    idNumber: 'Saniya-V',
    name: '11 Nov 2023 ',
    phoneNumber: '17 h 25 min',
    Email: '10',
    Membership: 'test4',
  },
];
export const CustomerOverviewTable = () => {
  return (
    <TableContainer component={Paper}>
      <Table aria-label='simple table'>
        <TableHead
          sx={{
            '& th': {
              backgroundColor: (theme) => theme.palette.grey[100],
              fontSize: '16px',
              fontWeight: 600,
              color: (theme) => theme.palette.text.primary,
              border: 'none',
            },
          }}
        >
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Phone Number</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>membership</TableCell>
            <TableCell></TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            backgroundColor: (theme) => theme.palette.grey[100],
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
            <TableRow
              key={row.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell scope='row'>{row.idNumber}</TableCell>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.phoneNumber}</TableCell>
              <TableCell>{row.Email}</TableCell>
              <TableCell>{row.Membership}</TableCell>
              <TableCell>
                <ButtonBase
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                  }}
                >
                  <Visibility color='primary' />
                  <Caption
                    sx={{
                      color: (theme) => theme.palette.primary.main,
                    }}
                  >
                    View
                  </Caption>
                </ButtonBase>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
