import {
  ButtonBase,
  Divider,
  Paper,
  Select,
  Skeleton,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import {
  useCreateInventoryChanges,
  useDeleteProduct,
  useGetProductDetails,
} from 'apis/Product/ProductApi';
import dayjs from 'dayjs';
import { useFormik } from 'formik';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { inventorySchema } from 'schemas';

import { Body1, Body2, Box, Subtitle3 } from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { DeleteSvg, EditSvg } from '@flyksoft/icons/svg/common';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { MoreDotsSvg } from '@flyksoft/icons/svg/common/MoreDotsSvg';
import { GetPermissionModal } from '@flyksoft/modules/Components/GetPermissionModal/GetPermissionModal';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { ROUTES } from '@flyksoft/routes/router';
import { formatEnglishDate } from 'helpers/date';
import { useSetAtom } from 'jotai';
import { globalErrorAtom } from 'store/jotai/globalAtom';

const ProductDetails = () => {
  const { id } = useParams();
  const [addChange, setAddChange] = useState<boolean>(false);
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const setAlert = useSetAtom(alertAtom);
  const setError = useSetAtom(globalErrorAtom);

  const { isLoading, data: productDetail } = useGetProductDetails(id!);
  const createInventory = useCreateInventoryChanges(id!);
  const deleteProduct = useDeleteProduct();

  const onSubmit = async (values, actions) => {
    setLoading(true);
    createInventory.mutateAsync(values, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Added successfully',
          severity: 'success',
        });
        setLoading(false);
        setAddChange(false);
      },
      onError: (e: any) => {
        setError(e.message);
        setLoading(false);
      }
    });
    actions.resetForm();
  };
  const handleDelete = () => {
    deleteProduct.mutate(id!);
    setDeleteModal(false);
  };

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    setValues,
  } = useFormik({
    initialValues: {
      type: 'personalUse',
      changes: 0,
      description: '',
    },
    validationSchema: inventorySchema,
    onSubmit,
  });
  return (
    <form onSubmit={handleSubmit} autoComplete='off'>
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
        <Grid sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          {productDetail?.images?.map((item) => (
            <img
              style={{
                border: '0.5px solid #E0E0E0',
                boxShadow: '0px 0px 10px 0px #E0E0E0',
                borderRadius: '10px',
                width: '150px',
                height: '100px',
                objectFit: 'cover',
              }}
              srcSet={`${item}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
              src={item.url}
              alt={item.file}
              loading='lazy'
            />
          ))}
        </Grid>

        {
          productDetail?.images?.length ? <Divider sx={{ height: 4, mt: 2, mb: 2 }} /> : null
        }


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
                      onClick={() =>
                        navigate(
                          `${ROUTES.PRODUCT_EDIT.main.href}/${productDetail?.id}`
                        )
                      }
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

        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Name
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                productDetail?.name
            }

          </Body1>
        </Grid>
        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Brand Name
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                productDetail?.brand?.name
            }

          </Body1>
        </Grid>
        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Category
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                productDetail?.category?.name
            }
          </Body1>
        </Grid>

        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Purchase cost
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                productDetail?.businessCost
            }
          </Body1>
        </Grid>

        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Sell price
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                productDetail?.price
            }
          </Body1>
        </Grid>

        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Vat
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                productDetail?.vat?.amount
            }
          </Body1>
        </Grid>

        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Vendor
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                productDetail?.vendor?.firstName + ' ' + productDetail?.vendor?.lastName
            }

          </Body1>
        </Grid>

        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Purchase date
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                productDetail?.purchaseDate ? formatEnglishDate(productDetail?.purchaseDate) : '-'
            }
          </Body1>
        </Grid>

        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Track inventory
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                (productDetail?.enableTrackInventory ? 'Yes' : 'No')
            }

          </Body1>
        </Grid>

        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Backbar product
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                (productDetail?.enableBackbar ? 'On' : 'Off')
            }

          </Body1>
        </Grid>

        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Retail product
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                (productDetail?.enableRetail ? 'On' : 'Off')
            }
          </Body1>
        </Grid>

        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Sell product online
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                (productDetail?.enableSaleOnline ? 'On' : 'Off')
            }

          </Body1>
        </Grid>

        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Commission enable
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                (productDetail?.enableCalculateCommission ? 'On' : 'Off')
            }
          </Body1>
        </Grid>

        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Assign an employee to sale
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                (productDetail?.enableEmployeeToSale ? 'On' : 'Off')
            }
          </Body1>
        </Grid>

        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Automatically add to new sales
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                (productDetail?.enableAutomaticallyAdd ? 'On' : 'Off')
            }
          </Body1>
        </Grid>

        <Grid item lg={12} mt={4} ml={2}>
          <Body1
            mb={2}
            fontSize={16}
            fontWeight={600}
            sx={{ color: '#808080' }}
          >
            Quantity
          </Body1>
          <Body1 fontSize={15} fontWeight={500}>
            {
              isLoading ?
                <Skeleton variant='text' width={"50%"} />
                :
                productDetail?.quantity
            }
          </Body1>
        </Grid>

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
            <Box
              mt={4}
              display='flex'
              sx={{ mt: 4 }}
              mb={2}
              flexDirection='row'
            >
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
                  Type
                </Body2>
                <Select
                  defaultValue='Other'
                  fullWidth
                  value={values.type}
                  id='type'
                  onChange={(e) => {
                    setFieldValue('type', e.target.value);
                  }}
                  onBlur={handleBlur}
                >
                  {[
                    { value: 'personalUse', label: 'Personal Use' },
                    { value: 'recount', label: 'Recount' },
                    { value: 'receivedStoke', label: 'Received Stoke' },
                    { value: 'other', label: 'Other' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.label}</MenuItem>
                  ))}
                </Select>
                {errors.type && touched.type && (
                  <ErrorTitle>{errors.type}</ErrorTitle>
                )}
              </Grid>
              <Grid item mb={2} sx={{ width: 300 }}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={2}
                >
                  Stroke Change
                </Body2>
                <InputText
                  size='small'
                  placeholder='e.g. 1 or -1'
                  value={values.changes}
                  id='changes'
                  onChange={(e) => {
                    setFieldValue('changes', Number(e.target.value));
                  }}
                  onBlur={handleBlur}
                />
                {errors.changes && touched.changes && (
                  <ErrorTitle>{errors.changes}</ErrorTitle>
                )}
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
                <InputText
                  size='small'
                  placeholder='e.g. return'
                  value={values.description}
                  id='description'
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.description && touched.description && (
                  <ErrorTitle>{errors.description}</ErrorTitle>
                )}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'end',
                    gap: 2,
                    py: 4,
                  }}
                >
                  <Button
                    variant='outlined'
                    onClick={() => setAddChange(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    loading={loading}
                    sx={{ borderRadius: '10px !important', px: 4 }}
                    variant='contained'
                    type='submit'
                  >
                    Add
                  </Button>
                </Box>
              </Grid>
            </>
          )}
        </Grid>
        <Grid item>
          <TableContainer component={Paper} sx={{}}>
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
                  <TableCell
                    sx={{ fontWeight: 600, fontSize: 15, border: 'none' }}
                  >
                    Description
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {productDetail?.quantityHistory?.map((info) => (
                  <TableRow sx={{ border: 'none' }}>
                    <TableCell
                      sx={{ fontSize: 14, color: '#808080', border: 'none' }}
                    >
                      {dayjs(info?.date).format('DD-MM-YYYY')}
                    </TableCell>
                    <TableCell
                      sx={{ fontSize: 14, color: '#808080', border: 'none' }}
                    >
                      {info.type}
                    </TableCell>
                    <TableCell
                      sx={{ fontSize: 14, color: '#808080', border: 'none' }}
                    >
                      {info.count}
                    </TableCell>
                    <TableCell
                      sx={{ fontSize: 14, color: '#808080', border: 'none' }}
                    >
                      {info.description}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
        <GetPermissionModal
          open={deleteModal}
          onPermission={handleDelete}
          onCancelation={() => setDeleteModal(false)}
          onClose={() => setDeleteModal(false)}
          title='Delete product?'
          subtitle='Are you sure you want to delete your products?'
          permButtonText='Delete'
        />
      </Grid>
    </form>
  );
};

export default ProductDetails;
const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
});
