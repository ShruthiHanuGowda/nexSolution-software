import React, { useState } from 'react';
import { useTheme } from '@mui/system';
import { Grid } from '@flyksoft/design/components/importer';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { ButtonBase } from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { MoreDotsSvg, PasswordSvg } from '@flyksoft/icons/svg';
import { ArchiveSvg } from '@flyksoft/icons/svg/common/ArchiveSvg';
import { Subtitle3 } from '@flyksoft/design';
import {
  Table,
  TableBody,
  TableHead,
  TableCell,
  TableContainer,
  TableRow,
} from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { Paper } from '@flyksoft/design/components/importer';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { Box } from '@flyksoft/design/components/importer';
import { useNavigate } from 'react-router-dom';
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';
import { Divider } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { AddMultipleProductModal } from './partials/AddMultipleProducts/AddMultipleProducts';
import { GetPermissionModal } from '@flyksoft/modules/Components/GetPermissionModal/GetPermissionModal';
import { AddSingleProduct } from './partials/AddSingleProduct/AddSingleProduct';
import { ROUTES } from '@flyksoft/routes/router';

function createData(
  productName: string,
  businessCost: string,
  stock: number,
  QTY: number,
  price: string,
  vat: string,
  total: string
) {
  return { productName, businessCost, stock, QTY, price, vat, total };
}

const rows = [
  createData('Shampoo', 'AED 50.00', 1, 1, 'AED 50.00', '5%', 'AED 52.00'),
  createData('Shampoo', 'AED 50.00', 1, 1, 'AED 50.00', '5%', 'AED 52.00'),
  createData('Shampoo', 'AED 50.00', 1, 1, 'AED 50.00', '5%', 'AED 52.00'),
  createData('Shampoo', 'AED 50.00', 1, 1, 'AED 50.00', '5%', 'AED 52.00'),
];
export const Products = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [getPerm, setGetPerm] = useState<boolean>(false);
  const [addSingleProd, setAddSingleProd] = useState<boolean>(false);
  return (
    <>
      <Grid
        container
        p={2}
        lg={8}
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: any) => theme.palette.background.paper,
          width: 'auto',
          maxWidth: '100% !important',
        }}
        direction='column'
        m={2}
      >
        <Grid
          mb={2}
          Item
          sx={{ display: 'flex', justifyContent: 'space-between' }}
        >
          <Body1 fontSize={20} fontWeight={600}>
            Purchase Order
          </Body1>
          <ButtonBase onClick={(event) => event.stopPropagation()}>
            <PopupState variant='popover' popupId='demo-popup-menu'>
              {(popupState) => (
                <>
                  <ButtonBase
                    {...bindTrigger(popupState)}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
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
                      onClick={() => console.log('sdf')}
                    >
                      <ArchiveSvg />
                      <Subtitle3>Archive</Subtitle3>
                    </MenuItem>
                    <MenuItem
                      sx={{ gap: 1, py: 1 }}
                      onClick={() => console.log('sdf')}
                    >
                      <PasswordSvg />
                      <Subtitle3>Change password</Subtitle3>
                    </MenuItem>
                  </Menu>
                </>
              )}
            </PopupState>
          </ButtonBase>
        </Grid>
        <Grid Item mb={2}>
          <Body1 fontSize={20} fontWeight={500}>
            PO #1
          </Body1>
        </Grid>
        <Grid mb={2} Item sx={{ display: 'flex', justifyContent: 'row' }}>
          <Grid
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.primary.main,
              width: '20px',
              height: '20px',
            }}
          ></Grid>
          <Grid>Open</Grid>
        </Grid>
        <Grid
          Item
          mt={2}
          sx={{ display: 'flex', justifyContent: 'space-between' }}
        >
          <Grid>
            <Body2
              mb={1}
              fontSize={16}
              fontWeight={500}
              sx={{ color: '#808080' }}
            >
              Vendor
            </Body2>
            <Body1 fontSize={15} fontWeight={500}>
              San Pick LLC
            </Body1>
          </Grid>
          <Grid>
            <Body2
              mb={1}
              fontSize={16}
              fontWeight={500}
              sx={{ color: '#808080' }}
            >
              Date Order
            </Body2>
            <Body1 fontSize={15} fontWeight={500}>
              December 27, 2023
            </Body1>
          </Grid>
        </Grid>
        <Grid Item mt={4}>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label='simple table'>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Product Name</TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='left'>
                    Business Cost&nbsp;
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    Stock&nbsp;
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='left'>
                    &nbsp;QTY
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    Price&nbsp;
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='center'>
                    Vat&nbsp;
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='right'>
                    Total&nbsp;
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align='right'></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => (
                  <TableRow
                    key={row.productName}
                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                  >
                    <TableCell
                      component='th'
                      sx={{ fontWeight: 600, fontSize: 14 }}
                      scope='row'
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'start',
                          alignItems: 'center',
                        }}
                      >
                        {row.productName}&nbsp;
                      </Box>
                    </TableCell>
                    <TableCell align='left'>{row.businessCost}</TableCell>
                    <TableCell align='center'>{row.stock}</TableCell>
                    <TableCell align='center'>
                      <InputText
                        inputProps={{
                          style: {
                            padding: '.3rem',
                            height: '30px',
                          },
                        }}
                        sx={{ width: '50px' }}
                        value={row.QTY}
                      />
                    </TableCell>
                    <TableCell align='center'>
                      <InputText
                        inputProps={{
                          style: {
                            padding: '.3rem',
                            height: '30px',
                          },
                        }}
                        sx={{ width: '100px' }}
                        value={row.price}
                      />
                    </TableCell>
                    <TableCell align='right'>{row.vat}</TableCell>
                    <TableCell align='right'>{row.total}</TableCell>
                    <TableCell align='right'>
                      {' '}
                      <TrashSvg />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
        <Divider />
        <Grid item>
          <Box
            ml={1.5}
            mt={4}
            display='flex'
            sx={{ mt: 4 }}
            mb={2}
            flexDirection='row'
          >
            <AddSquare
              style={{ cursor: 'pointer', width: 20, height: 20 }}
              onClick={() => navigate(ROUTES.PRODUCT_NEW_PURCHASE.main.href)}
            />{' '}
            <Body2
              alignItems='center'
              justifyContent='center'
              display='flex'
              fontSize={15}
              fontWeight={500}
              sx={{
                ml: 1,
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
              }}
              onClick={() => setAddSingleProd(true)}
            >
              Add Product
            </Body2>
          </Box>
          {addSingleProd && <AddSingleProduct />}
        </Grid>
        <Divider />
        <Grid
          mt={2}
          sx={{
            display: 'flex',
            justifyContent: 'start',
            alignItems: 'end',
            flexDirection : 'column'
          }}
        >
          <Body1 mb={2} fontWeight={500}>Sub Total: AED 50.00</Body1>
          <Body1 mb={2} fontWeight={500}>Vat: AED 2.50</Body1>
          <Body1 fontWeight={600}>Total: AED 25.00</Body1>
        </Grid>
        <Box
          sx={{
            display: 'flex',
            gap: 2,
            pt: 1,
            justifyContent: 'end',
          }}
          mt={20}
        >
          <Button variant='outlined' sx={{ px: 4 }}>
            Cancel
          </Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 5 }}
            variant='contained'
            onClick={() => navigate('/en/product/purchase-send')}
          >
            Next
          </Button>
        </Box>
        <AddMultipleProductModal
          open={addSingleProd}
          onClose={() => setAddSingleProd(false)}
        />
        <GetPermissionModal
          open={getPerm}
          onPermission={() => {
            setGetPerm(false);
            navigate('/en/product/purchase-send');
          }}
          onCancelation={() => setGetPerm(false)}
          onClose={() => setGetPerm(false)}
          title='Receive all & Close'
          subtitle='Confirm that all products are received. Inventory will be
updated automatically and the purchase order will be
marked as closed.'
          permButtonText='confirm'
        />
      </Grid>
    </>
  );
};
