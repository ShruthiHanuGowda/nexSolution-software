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
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import { EditFillSvg } from '@flyksoft/icons/svg/common/EditFillSvg';
import { ROUTES } from '@flyksoft/routes/router';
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
export const CustomerOverviewTable = ({ customers }) => {
  const navigate = useNavigate();
  // const filteredCustomerQuery = useGetFilteredCustomer(BRANCH_ID);

  // // Access the data
  // const customers = filteredCustomerQuery.data?.customers || [];
  console.log('customers  customers ', customers);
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
            <TableCell>ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Phone Number</TableCell>
            <TableCell>Email</TableCell>
            {/* <TableCell>membership</TableCell> */}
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
          {customers?.map((row, i) => (
            <TableRow
              onClick={() => navigate(ROUTES.CUSTOMER_DETAILS.main.href)}
              sx={{ cursor: 'pointer' }}
              key={row.id}
            >
              <TableCell scope='row'>{i}</TableCell>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.phone}</TableCell>
              <TableCell>{row.email}</TableCell>
              {/* <TableCell>{row.Membership}</TableCell> */}
              <TableCell onClick={(event) => event.stopPropagation()}>
                <PopupState variant='popover' popupId='demo-popup-menu'>
                  {(popupState) => (
                    <>
                      <ButtonBase
                        {...bindTrigger(popupState)}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5,
                          transform: 'rotate(90deg)',
                        }}
                      >
                        <MoreDotsSvg color='primary' />
                      </ButtonBase>
                      <Menu
                        slotProps={{
                          paper: {
                            sx: {
                              border: (theme) =>
                                `1px solid ${theme.palette.grey[400]}`,
                              boxShadow: (theme) => theme.shadows[14],
                              borderRadius: (theme) => theme.spacing(1.2),
                            },
                          },
                        }}
                        {...bindMenu(popupState)}
                      >
                        <MenuItem
                          sx={{ gap: 1, py: 1 }}
                          onClick={() => {
                            navigate(ROUTES.EDIT_CUSTOMER.main.href + '/ids');
                          }}
                        >
                          <EditFillSvg />
                          <Body2>Edit</Body2>
                        </MenuItem>
                        <MenuItem
                          sx={{ gap: 1, py: 1 }}
                          onClick={popupState.close}
                        >
                          <DeleteSvg />
                          <Body2>Delete</Body2>
                        </MenuItem>
                      </Menu>
                    </>
                  )}
                </PopupState>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
