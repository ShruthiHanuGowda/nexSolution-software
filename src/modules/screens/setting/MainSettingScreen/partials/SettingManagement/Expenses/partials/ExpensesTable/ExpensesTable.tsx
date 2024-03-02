import { useNavigate } from 'react-router-dom';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';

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
import { MoreDotsSvg } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';
import { ImportSvg } from '@flyksoft/icons/svg/common/ImportSvg';
import { ExportSvg } from '@flyksoft/icons/svg/common/ExportSvg';
import { RefreshSvg } from '@flyksoft/icons/svg/common/RefreshSvg';
import { DropMenue } from '@flyksoft/modules/Components/DropMenue/DropMenue';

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
              onClick={() => navigate(ROUTES.SETTING_PACKAGE_DETAILS.main.href)}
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
                <DropMenue />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
