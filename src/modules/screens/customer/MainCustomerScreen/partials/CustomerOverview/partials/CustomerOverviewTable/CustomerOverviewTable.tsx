import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { atom, useSetAtom } from 'jotai';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { useTranslation } from 'react-i18next';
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
import { MoreDotsSvg } from '@flyksoft/icons/svg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import { EditFillSvg } from '@flyksoft/icons/svg/common/EditFillSvg';
import { ROUTES } from '@flyksoft/routes/router';
import { Skeleton } from '@mui/material';
import { Box } from '@mui/system';

export const selectDeleteCustomerAtom = atom<any>(null);
export const CustomerOverviewTable = ({ customers }) => {
  const navigate = useNavigate();
  const setDeleteCustomer = useSetAtom(selectDeleteCustomerAtom);
  const { t } = useTranslation();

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
            <TableCell>{t('ID')}</TableCell>
            <TableCell>{t('Name')}</TableCell>
            <TableCell>{t('Phone Number')} </TableCell>
            <TableCell>{t('Email')}</TableCell>
            <TableCell></TableCell>
            <TableCell></TableCell>
          </TableRow>
        </TableHead>
        <TableBody
          sx={{
            backgroundColor: (theme) => theme.palette.grey[100],
            '& tr': {
              '& td': {
                fontSize: '14px',
                fontWeight: '400',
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
          {
            !customers && (
              <TableRow sx={{ cursor: 'pointer' }}>
                <TableCell scope='row'><Skeleton variant='text' /></TableCell>
                <TableCell><Skeleton variant='text' /></TableCell>
                <TableCell><Skeleton variant='text' /></TableCell>
                <TableCell><Skeleton variant='text' /></TableCell>
                <TableCell><Skeleton variant='text' /></TableCell>
              </TableRow>
            )
          }
          {customers?.map((row) => (
            <TableRow
              onClick={() =>
                navigate(`${ROUTES.CUSTOMER_DETAILS.main.href}/${row.id}`)
              }
              sx={{ cursor: 'pointer' }}
              key={row.number}
            >
              <TableCell scope='row'>{row.number}</TableCell>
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
                            navigate(
                              `${ROUTES.EDIT_CUSTOMER.main.href}/${row.id}`
                            );
                          }}
                        >
                          <EditFillSvg />
                          <Body2>{t('Edit')}</Body2>
                        </MenuItem>
                        <MenuItem
                          sx={{ gap: 1, py: 1 }}
                          onClick={() => {
                            popupState.close;
                            setDeleteCustomer(row);
                          }}
                        >
                          <DeleteSvg />
                          <Body2>{t('Delete')}</Body2>
                        </MenuItem>
                      </Menu>
                    </>
                  )}
                </PopupState>
              </TableCell>
              <Box mt={2}>
                <PrintOutlinedIcon />
              </Box>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
