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

const rows = [
  {
    ID: '1',
    Category: 'Cleanser',
    Brand: 'Ogx',
    Name: 'Shampoo',
    Price: 'AED 20.00',
    QTY: '10',
  },
];
export const ProductListOverviewTable = () => {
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
            <TableCell>ID</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Brand</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>QTY</TableCell>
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
              onClick={() => navigate(ROUTES.PRODUCT_DETAILS.main.href)}
              sx={{ cursor: 'pointer' }}
              key={row.id}
            >
              <TableCell scope='row'>{row.ID}</TableCell>
              <TableCell>{row.Category}&nbsp;</TableCell>
              <TableCell>{row.Brand}&nbsp;</TableCell>
              <TableCell>{row.Name}&nbsp;</TableCell>
              <TableCell>{row.Price}&nbsp;</TableCell>
              <TableCell>{row.QTY}&nbsp;</TableCell>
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
