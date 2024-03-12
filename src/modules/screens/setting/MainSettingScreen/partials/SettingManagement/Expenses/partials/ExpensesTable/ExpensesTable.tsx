import { useNavigate } from 'react-router-dom';
import {
  Body2,
  ButtonBase,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { DropMenue } from '@flyksoft/modules/Components/DropMenue/DropMenue';
import { ROUTES } from '@flyksoft/routes/router';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';

const TABLE_HEADERS = [
  'Date',
  'Name',
  'Expenses type',
  'Payment method',
  'Amount',
  'Vat',
  'Total',
];

const TABLE_ROWS = [
  {
    ID: '2/13/2024',
    Date: 'Test',
    PackageName: 'Stationary Expenses',
    Customer: 'Cash',
    Status: 'AED 50.00',
    Price: 'AED 5.00',
    Total: 'AED 55.00',
  },
];

export const ExpensesTable = (props) => {
  const navigate = useNavigate();
  const DropMenueItems = [
    {
      lable: 'Edit',
      icon: <EditSvg />,
      onClick: () => navigate(ROUTES.SETTING_EDIT_EXPENSES.main.href),
    },
    {
      lable: 'Delete',
      icon: <DeleteSvg />,
      onClick: () => console.log('deletion'),
    },
  ];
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
            {TABLE_HEADERS.map((item) => (
              <TableCell>{item}</TableCell>
            ))}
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
          {TABLE_ROWS.map((row, index) => (
            <TableRow
              onClick={() => props.openDrawer()}
              sx={{
                cursor: 'pointer',
                '& td': {
                  fontWeight: '600',
                },
              }}
              key={index}
            >
              <TableCell scope='row'>{row.ID}</TableCell>
              <TableCell>{row.Date}&nbsp;</TableCell>
              <TableCell>{row.PackageName}&nbsp;</TableCell>
              <TableCell>{row.Customer}&nbsp;</TableCell>
              <TableCell>{row.Status}&nbsp;</TableCell>
              <TableCell>{row.Price}&nbsp;</TableCell>
              <TableCell>{row.Total}</TableCell>
              <TableCell onClick={(event) => event.stopPropagation()}>
                <DropMenue items={DropMenueItems} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
