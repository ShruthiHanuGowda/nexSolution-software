import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { ShowContainedSvg } from '@flyksoft/icons/svg/common/ShowContained';
const ROWS = [
  {
    Employee: 'Saniya-V',
    Services: '1',
    Service_Sales: '50.00',
    Products: '1',
    Product_Sales: '10.00',
    Total: '60.00',
  },
  {
    Employee: 'Tina-Mose',
    Services: '1',
    Service_Sales: '100.00',
    Products: '1',
    Product_Sales: '20.00',
    Total: '120.00',
  },
  {
    Employee: 'Maria-Ela',
    Services: '1',
    Service_Sales: '80.00',
    Products: '1',
    Product_Sales: '15.00',
    Total: '95.00',
  },
];

export const SalesReportTable = () => {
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
            <TableCell>Services</TableCell>
            <TableCell>Service Sales</TableCell>
            <TableCell>Products</TableCell>
            <TableCell>Product Sales</TableCell>
            <TableCell>Total</TableCell>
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
          {ROWS.map((row) => (
            <TableRow sx={{ cursor: 'pointer' }} key={row.Employee}>
              <TableCell scope='row'>{row.Employee}</TableCell>
              <TableCell scope='row'>{row.Services}</TableCell>
              <TableCell>{row.Service_Sales}</TableCell>
              <TableCell>{row.Products}</TableCell>
              <TableCell>{row.Product_Sales}</TableCell>
              <TableCell>{row.Total}</TableCell>
            </TableRow>
          ))}
          <TableRow sx={{ cursor: 'pointer' }} key={'row.Employee'}>
            <TableCell
              sx={{ fontSize: '14px !important', fontWeight: 600 }}
              colSpan={2}
              scope='row'
            >
              Sub Total : AED 275.00
            </TableCell>
            <TableCell
              sx={{ fontSize: '14px !important', fontWeight: 600 }}
              colSpan={2}
            >
              Vat Total : AED 275.00
            </TableCell>
            <TableCell
              sx={{ fontSize: '14px !important', fontWeight: 600 }}
              colSpan={1}
            >
              Grand Total : AED 275.00
            </TableCell>
            <TableCell>
              <ShowContainedSvg style={{ width: '20px', height: '20px' }} />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};
