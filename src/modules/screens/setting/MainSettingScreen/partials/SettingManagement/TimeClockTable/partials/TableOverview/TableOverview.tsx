import { useState } from 'react';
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
import { GetPermissionModal } from '@flyksoft/modules/Components/GetPermissionModal/GetPermissionModal';

const rows = [
  {
    Date: 'Sat, feb 3, 2024',
    Employee: 'Saniya-V',
    Location: 'Beautiful Minds Salon',
    Clock_In: '8:30 AM',
    Clock_Out: '11:00 PM',
    PaidHours: '14 hr 30 min',
  },
  {
    Date: 'Sat, feb 3, 2024',
    Employee: 'Maria-Ela',
    Location: 'Beautiful Minds Salon Business Bay',
    Clock_In: '8:30 AM',
    Clock_Out: '11:00 PM',
    PaidHours: '14 hr 30 min',
  },
  {
    Date: 'Sat, feb 3, 2024',
    Employee: 'Saniya-V',
    Location: 'Beautiful Minds Salon',
    Clock_In: '8:30 AM',
    Clock_Out: '11:00 PM',
    PaidHours: '14 hr 30 min',
  },
];
export const TableOverview = () => {
  const navigate = useNavigate();
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const [reorderModal, setReorderModal] = useState<boolean>(false);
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
            <TableCell>Employee</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Clock-in</TableCell>
            <TableCell>Clock-Out</TableCell>
            <TableCell>Paid Hours</TableCell>
            <TableCell>&nbsp;</TableCell>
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
            <TableRow
              onClick={() =>
                navigate(ROUTES.PRODUCT_PURCHASE_CHECKOUT.main.href)
              }
              sx={{ cursor: 'pointer' }}
              key={row.id}
            >
              <TableCell scope='row'>{row.PO}</TableCell>
              <TableCell>{row.Date}&nbsp;</TableCell>
              <TableCell>{row.Vendor}&nbsp;</TableCell>
              <TableCell>{row.Status}&nbsp;</TableCell>
              <TableCell>{row.Received}&nbsp;</TableCell>
              <TableCell>{row.Total}&nbsp;</TableCell>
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
                            navigate(
                              ROUTES.PRODUCT_PURCHASE_CHECKOUT.main.href
                            );
                          }}
                        >
                          <Body2>View</Body2>
                        </MenuItem>
                        <MenuItem
                          sx={{ gap: 1, py: 1 }}
                          onClick={() => {
                            popupState.close();
                            navigate(
                              ROUTES.PRODUCT_PURCHASE_RECEIVED.main.href
                            );
                          }}
                        >
                          <Body2>Received</Body2>
                        </MenuItem>
                        <MenuItem
                          sx={{ gap: 1, py: 1 }}
                          onClick={popupState.close}
                        >
                          <Body2>Print</Body2>
                        </MenuItem>
                        <MenuItem
                          sx={{ gap: 1, py: 1 }}
                          onClick={popupState.close}
                        >
                          <Body2>Email</Body2>
                        </MenuItem>
                        <MenuItem
                          sx={{ gap: 1, py: 1 }}
                          onClick={() => {
                            popupState.close();
                            setReorderModal(true);
                          }}
                        >
                          <Body2>Reorder</Body2>
                        </MenuItem>
                        <MenuItem
                          sx={{ gap: 1, py: 1 }}
                          onClick={() => {
                            popupState.close();
                            setDeleteModal(true);
                          }}
                        >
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
      <GetPermissionModal
        open={deleteModal}
        onPermission={() => setDeleteModal(false)}
        onCancelation={() => setDeleteModal(false)}
        onClose={() => setDeleteModal(false)}
        title='Delete Purchase Order'
        subtitle='Are you sure you want to delete this purchase order?'
        permButtonText='confirm'
      />
      <GetPermissionModal
        open={reorderModal}
        onPermission={() => setReorderModal(false)}
        onCancelation={() => setReorderModal(false)}
        onClose={() => setReorderModal(false)}
        title='Reorder Purchase Order'
        subtitle='Are you sure you want to reorder this purchase order?'
        permButtonText='Reorder'
      />
    </TableContainer>
  );
};
