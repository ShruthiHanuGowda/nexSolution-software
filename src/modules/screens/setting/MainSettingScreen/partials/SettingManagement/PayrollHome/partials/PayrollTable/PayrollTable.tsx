import { useNavigate } from 'react-router-dom';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { ROUTES } from '@flyksoft/routes/router';

const TABLE_HEADERS = [
  'Name',
  'Hours',
  'Blocked',
  'Hourly Comp',
  'Services',
  'Service Sales',
  'Service Comp',
  'Products',
  'Product Sales',
  'Products Comp',
  'Tips',
  'Pay Adjustments',
  'Total',
];

const TABLE_ROWS = [
  {
    Name: 'Total',
    Hours: '0',
    Blocked: '0',
    HourlyComp: '0.00',
    Services: '0',
    ServiceSales: '0.00',
    ServiceComp: '0.00',
    Products: '0',
    ProductSales: "0.00",
    ProductsComp: '0.00',
    Tips: '0.00',
    PayAdjustments: '0.00',
    Total: "0.00",
  },
];


export const TableSimple = (props) => {
  const navigate = useNavigate();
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
              border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,

            },
          }}
        >
          <TableRow>
            {TABLE_HEADERS.map((item) => (
              <TableCell>{item}</TableCell>
            ))}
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
          {TABLE_ROWS.map((row, index) => (
            <TableRow
              onClick={() => navigate(ROUTES.SETTING_PACKAGE_DETAILS.main.href)}
              sx={{
                cursor: 'pointer',
                '& td': {
                  fontWeight: '600',
                  border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
                },
              }}
              key={index}
            >
              <TableCell scope='row'>{row.Name}</TableCell>
              <TableCell>{row.Hours}</TableCell>
              <TableCell>{row.Blocked}</TableCell>
              <TableCell>{row.HourlyComp}</TableCell>
              <TableCell>{row.Services}</TableCell>
              <TableCell>{row.ServiceSales}</TableCell>
              <TableCell>{row.ServiceComp}</TableCell>
              <TableCell>{row.Products}</TableCell>
              <TableCell>{row.ProductSales}</TableCell>
              <TableCell>{row.ProductsComp}</TableCell>
              <TableCell>{row.Tips}</TableCell>
              <TableCell>{row.PayAdjustments}</TableCell>
              <TableCell>{row.Total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
