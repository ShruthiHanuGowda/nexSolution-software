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
    Date: '4/12/2024',
    Package_Name: 'Lip Flips',
    Status: 'Active',
    Used: '10',
    Value: '200.00',
    Sale_Price: '100.00',
  },
  {
    Date: '4/12/2024',
    Package_Name: 'Hydra Facial Package',
    Status: 'Expired',
    Used: '50',
    Value: '120.00',
    Sale_Price: '60.00',
  },
];

export const PackageSummaryTable = () => {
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
            <TableCell>Date</TableCell>
            <TableCell align='center'>Package Name</TableCell>
            <TableCell align='center'>Status</TableCell>
            <TableCell align='center'>Used#</TableCell>
            <TableCell align='center'>Value</TableCell>
            <TableCell align='center'>Sale Price</TableCell>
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
            <TableRow sx={{ cursor: 'pointer' }} key={row.Date}>
              <TableCell scope='row'>{row.Date}</TableCell>
              <TableCell align='center' scope='row'>
                {row.Package_Name}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Status}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Used}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Value}
              </TableCell>
              <TableCell align='center' scope='row'>
                {row.Sale_Price}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
