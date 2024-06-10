import { useNavigate } from 'react-router-dom';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import moment from 'moment';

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
import { ExportSvg } from '@flyksoft/icons/svg/common/ExportSvg';
import { ImportSvg } from '@flyksoft/icons/svg/common/ImportSvg';
import { RefreshSvg } from '@flyksoft/icons/svg/common/RefreshSvg';
import { ROUTES } from '@flyksoft/routes/router';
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
            },
          }}
        >
          <TableRow>
            {props.headers.map((item) => (
              <TableCell>{item}</TableCell>
            ))}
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
          {props.rows.map((row, index) => (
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
              <TableCell scope='row'>{row.id}</TableCell>
              <TableCell>
                {' '}
                {moment(row.createdAt).format('YYYY-MM-DD')}{' '}
              </TableCell>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.customer}&nbsp;</TableCell>
              <TableCell>{row.status}&nbsp;</TableCell>
              <TableCell>{row.price}&nbsp;</TableCell>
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
                            popupState.close();
                          }}
                        >
                          <RefreshSvg style={{ width: 15, height: 15 }} />
                          <Body2>Restore</Body2>
                        </MenuItem>
                        <MenuItem
                          sx={{ gap: 1, py: 1 }}
                          onClick={popupState.close}
                        >
                          <ImportSvg style={{ width: 15, height: 15 }} />
                          <Body2>Import</Body2>
                        </MenuItem>
                        <MenuItem
                          sx={{ gap: 1, py: 1 }}
                          onClick={popupState.close}
                        >
                          <ExportSvg style={{ width: 15, height: 15 }} />
                          <Body2>Export</Body2>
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
