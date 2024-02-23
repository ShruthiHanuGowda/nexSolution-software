import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { ProductImages } from './partials/ProductImages/ProductImages';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { DeleteSvg, EditSvg } from '@flyksoft/icons/svg/common';
import {
  Body1,
  Body2,
  Box,
  Caption,
  Subtitle1,
  Subtitle3,
} from '@flyksoft/design';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { Avatar, ButtonBase, Divider, Hidden, Modal } from '@mui/material';
import { MoreDotsSvg } from '@flyksoft/icons/svg/common/MoreDotsSvg';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  TableHead,
} from '@mui/material';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { GetPermissionModal } from '@flyksoft/modules/Components/GetPermissionModal/GetPermissionModal';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@flyksoft/routes/router';

const productDetails = [
  { title: 'Name', desc: 'Shampoo' },
  { title: 'Brand Name', desc: 'ogx' },
  { title: 'Category', desc: 'Cleanser' },
  { title: 'Purchase cost', desc: 'AED 20.00' },
  { title: 'Sell price', desc: 'AED 15.00' },
  { title: 'Vat', desc: '5%' },
  { title: 'Vendor', desc: 'ogx store' },
  { title: 'Purchase date', desc: '4/25/2024' },
  { title: 'Track inventory', desc: 'Yes' },
  { title: 'Desired quantity on hand', desc: '10' },
  { title: 'Low quantity warning', desc: '3' },
  { title: 'Backbar product', desc: 'Off' },
  { title: 'Retail product', desc: 'Off' },
  { title: 'Sell product online', desc: 'Off' },
  { title: 'Commission enable', desc: 'Yes' },
  { title: 'Assign an employee to sale', desc: 'Yes' },
  { title: 'Automatically add to new sales', desc: 'No' },
  { title: 'Quantity', desc: '-2' },
];

const productDetailsInfo = [
  { Date: '12/26/2023', Type: 'Other', Change: '+5' },
  { Date: '12/26/2023', Type: 'Professional Use', Change: '-15' },
  { Date: '12/26/2023', Type: 'Recount', Change: '-7' },
  { Date: '12/26/2023', Type: 'Received Stoke', Change: '+5' },
  { Date: '12/26/2023', Type: 'Inventory count', Change: '+10' },
];

export const ProductDetails = () => {
  const [addChange, setAddChange] = useState<boolean>(false);
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const navigate = useNavigate();
  return (
    <Grid
      container
      m={5}
      p={2}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: 'auto',
      }}
      direction='column'
    >
      <Grid sx={{ display: 'flex' }}>
        <ProductImages />
        <ProductImages />
        <ProductImages />
      </Grid>

      <Divider sx={{ height: 4, mt: 2, mb: 2 }} />

      <Grid
        item
        lg={12}
        ml={2}
        sx={{ display: 'flex', justifyContent: 'space-between' }}
      >
        <Body2 fontSize={20} fontWeight={600}>
          Details
        </Body2>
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
                    onClick={() => navigate(ROUTES.PRODUCT_EDIT.main.href)}
                  >
                    <EditSvg />
                    <Subtitle3>Edit</Subtitle3>
                  </MenuItem>
                  <MenuItem
                    sx={{ gap: 1, py: 1 }}
                    onClick={() => {
                      setDeleteModal(true);
                    }}
                  >
                    <DeleteSvg />
                    <Subtitle3>Delete</Subtitle3>
                  </MenuItem>
                </Menu>
              </>
            )}
          </PopupState>
        </ButtonBase>
      </Grid>
      {productDetails.map((detail) => {
        return (
          <Grid item lg={12} mt={4} ml={2}>
            <Body1
              mb={2}
              fontSize={16}
              fontWeight={600}
              sx={{ color: '#808080' }}
            >
              {detail.title}
            </Body1>
            <Body1 fontSize={15} fontWeight={500}>
              {detail.desc}
            </Body1>
          </Grid>
        );
      })}
      <Grid
        item
        mt={4}
        ml={2}
        sx={{ display: 'flex', flexDirection: 'column !important ' }}
      >
        <Body1 fontSize={15} fontWeight={600}>
          Inventory changes
        </Body1>
        {!addChange ? (
          <Box mt={4} display='flex' sx={{ mt: 4 }} mb={2} flexDirection='row'>
            <AddSquare
              style={{ cursor: 'pointer', width: 20, height: 20 }}
              onClick={() => setAddChange(true)}
            />{' '}
            <Body2
              alignItems='center'
              justifyContent='center'
              display='flex'
              ml={1}
              sx={{
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
              }}
              onClick={() => setAddChange(true)}
            >
              Add Change
            </Body2>
          </Box>
        ) : (
          <>
            <Grid item mb={2} mt={4} sx={{ width: 300 }}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                Stroke Change
              </Body2>
              <InputText size='small' placeholder='Enter the barcode' />
            </Grid>
            <Grid item mb={2} sx={{ width: 300 }}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                Description
              </Body2>
              <InputText size='small' placeholder='e.g. return' />
              <Box
                sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}
              >
                <Button variant='outlined' onClick={() => console.log('')}>
                  Cancel
                </Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                  onClick={() => console.log('')}
                >
                  Add
                </Button>
              </Box>
            </Grid>
          </>
        )}
      </Grid>
      <Grid item>
        <TableContainer component={Paper} sx={{ width: '400px' }}>
          <Table sx={{ border: 'none' }}>
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{ fontWeight: 600, fontSize: 15, border: 'none' }}
                >
                  Date
                </TableCell>
                <TableCell
                  sx={{ fontWeight: 600, fontSize: 15, border: 'none' }}
                >
                  Type
                </TableCell>
                <TableCell
                  sx={{ fontWeight: 600, fontSize: 15, border: 'none' }}
                >
                  Change
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {productDetailsInfo.map((info) => (
                <TableRow sx={{ border: 'none' }}>
                  <TableCell
                    sx={{ fontSize: 14, color: '#808080', border: 'none' }}
                  >
                    {info.Date}
                  </TableCell>
                  <TableCell
                    sx={{ fontSize: 14, color: '#808080', border: 'none' }}
                  >
                    {info.Type}
                  </TableCell>
                  <TableCell
                    sx={{ fontSize: 14, color: '#808080', border: 'none' }}
                  >
                    {info.Change}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
      <GetPermissionModal
        open={deleteModal}
        onPermission={() => setDeleteModal(false)}
        onCancelation={() => setDeleteModal(false)}
        onClose={() => setDeleteModal(false)}
        title='Delete product?'
        subtitle='Are you sure you want to delete your products?'
        permButtonText='Delete'
      />
    </Grid>
  );
};
