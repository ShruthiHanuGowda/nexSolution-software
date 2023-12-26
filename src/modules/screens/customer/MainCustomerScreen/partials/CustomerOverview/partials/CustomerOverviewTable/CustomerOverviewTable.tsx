import {
  ButtonBase,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { MoreDotsSvg } from '@flyksoft/icons/svg';

const rows = [
  {
    id: '0',
    idNumber: '1',
    name: 'Martin Peter ',
    phoneNumber: '+97470799177',
    Email: 'martin12345@gmail.com',
    Membership: 'Golden',
  },
  {
    id: '1',
    idNumber: '2',
    name: 'Martin Peter ',
    phoneNumber: '+97470799177',
    Email: 'martin12345@gmail.com',
    Membership: 'Golden',
  },
  {
    id: '1',
    idNumber: '3',
    name: 'Martin Peter ',
    phoneNumber: '+97470799177',
    Email: 'martin12345@gmail.com',
    Membership: 'Golden',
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
            <TableRow key={row.id}>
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
                  <MoreDotsSvg color='primary' />
                </ButtonBase>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
