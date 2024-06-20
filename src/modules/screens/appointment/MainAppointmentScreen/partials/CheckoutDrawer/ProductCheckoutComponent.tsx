import { useState } from 'react';
import ExpandLess from '@mui/icons-material/ExpandLess';
import {
  Autocomplete,
  Box,
  CircularProgress,
  Collapse,
  Divider,
  List,
  ListItemButton,
  styled,
  TextField,
  Typography,
} from '@mui/material';
import {
  useClearInvoiceDiscount,
  useDeleteInvoiceItem,
  useUpdateInvoiceEmployee,
} from 'apis/Invoice/invoiceApi';
import { useGetEmployeesSearch } from 'apis/Service/serviceApis';
import { useSetAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components';
import { ArrowRight, TrashSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { ApplyItemtoServiceModal } from './ApplyItemtoServiceModal';
import { ChangeProductPriceModal } from './ChangeProductPriceModal';

const ProductCheckoutComponent = ({ product, invoiceId }) => {
  const [selectedItem, setSelectedItem] = useState([]);
  const [showPackageModal, setShowPackageModal] = useState(false);
  const [selectedDiscountType, setSelectedDiscountType] = useState('');

  const [open, setOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(
    product?.employee?.id
  );
  const setAlert = useSetAtom(alertAtom);
  const [openPriceModal, setOpenPriceModal] = useState(false);

  const deleteInvoiceProduct = useDeleteInvoiceItem(invoiceId, 'product');

  const { data: searchEmployee, isLoading } = useGetEmployeesSearch(' ');
  const updateProductEmployee = useUpdateInvoiceEmployee(
    invoiceId,
    'product',
    product?.product?.id
  );
  const clearDiscount = useClearInvoiceDiscount(
    invoiceId,
    'product',
    product?.id
  );
  const employeesList =
    searchEmployee?.results?.map((item) => ({
      label: item?.name,
      id: item?.id,
      duration: item?.duration,
      price: item?.price,
    })) || [];

  const handleDelete = () => {
    deleteInvoiceProduct.mutate(product?.id, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Product successfully deleted!',
          severity: 'success',
        });
      },
    });
  };

  const handleClick = () => {
    setOpen(!open);
  };
  const handleClearDiscount = () => {
    clearDiscount.mutate(
      {},
      {
        onSuccess: () => {
          setAlert({
            open: true,
            message: 'Discount successfully deleted!',
            severity: 'success',
          });
        },
      }
    );
  };

  const handleAddEmployee = (employeeId) => {
    updateProductEmployee.mutate(employeeId, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Product employee successfully updated!',
          severity: 'success',
        });
      },
    });
  };
  return (
    <>
      <ChangeProductPriceModal
        product={product}
        open={openPriceModal}
        onClose={() => setOpenPriceModal(false)}
        invoiceId={invoiceId}
        serviceId={product?.id}
      />
      <ApplyItemtoServiceModal
        service={product}
        open={showPackageModal}
        onClose={() => setShowPackageModal(false)}
        invoiceId={invoiceId}
        serviceId={product?.id}
        selectedItem={selectedItem}
        discountType={selectedDiscountType}
        itemType='product'
      />
      <Box sx={{ display: 'flex', flexDirection: 'column', mt: 1 }}>
        <List
          sx={{
            pl: 3,
            width: '100%',
            maxWidth: 360,
            bgcolor: 'background.paper',
            '& .MuiButtonBase-root': {
              paddingLeft: 0,
              paddingBottom: 0,
            },
            '&. MuiList-root': {
              paddingBottom: 0,
            },
          }}
          component='nav'
          aria-labelledby='nested-list-subheader'
        >
          <ListItemButton onClick={handleClick}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
                alignItems: 'center',
              }}
            >
              <Box sx={{ display: 'flex' }}>
                {open ? <ExpandLess /> : <ArrowRight />}
                <Body2
                  sx={{ fontSize: '14px', fontWeight: '600', ml: 2, mt: '2px' }}
                >
                  {product?.product?.name}
                </Body2>
              </Box>
              {open ? (
                <TrashSvg
                  fill='#808080'
                  onClick={() => handleDelete()}
                  sx={{
                    width: '20px',
                    height: '20px',
                  }}
                />
              ) : (
                <Typography fontSize={14} fontWeight={500} color='#101010'>
                  {/* AED {product?.discountedPrice * product?.quantity} */}
                  {product.actualPrice !== product.price ? (
                    <>
                      <span
                        style={{
                          textDecoration: 'line-through',
                          marginRight: '8px',
                        }}
                      >
                        AED
                        {Number(
                          product?.actualPrice * product?.quantity
                        ).toFixed(2)}
                      </span>
                      AED{' '}
                      {Number(
                        product?.discountedPrice * product?.quantity
                      ).toFixed(2)}
                    </>
                  ) : (
                    `AED ${Number(product?.discountedPrice * product?.quantity).toFixed(2)}`
                  )}
                </Typography>
              )}
            </Box>
          </ListItemButton>
          <Collapse in={open} timeout='auto' unmountOnExit>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mt: 2,
                pl: 5,
              }}
            >
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Typography
                    sx={{ fontSize: '12px', color: '#808080', mr: 1 }}
                  >
                    Quantity
                  </Typography>
                  <Typography sx={{ fontSize: '14px', fontWeight: 500, mr: 1 }}>
                    {product?.quantity}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Body2 sx={{ fontSize: '12px', color: '#808080', mr: 1 }}>
                    Price
                  </Body2>

                  <Typography
                    fontSize={14}
                    fontWeight={500}
                    color='#101010'
                    sx={{ display: 'flex', gap: 1 }}
                  >
                    {product?.discountedPrice}
                  </Typography>
                </Box>
              </Box>
              <Box onClick={() => setOpenPriceModal(!openPriceModal)}>
                <Typography fontSize={12} fontWeight={500} color='#5546A0'>
                  Change price
                </Typography>
              </Box>
            </Box>
          </Collapse>
        </List>
        <Box
          sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center', pl: 8 }}
        >
          <Body2 sx={{ fontSize: '12px', color: '#808080' }}>sold by</Body2>
          {/* <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
            {product?.employee?.firstName} {product?.employee?.lastName}
          </Typography> */}
          {isLoading ? (
            <CircularProgress
              sx={{
                width: '40px !important',
                height: '40px !important',
              }}
            />
          ) : (
            <StyledAutocomplete
              disablePortal
              id='employee'
              value={
                employeesList.find(
                  (employee) => employee.id === selectedEmployee
                )?.label
              }
              options={employeesList}
              sx={{}}
              onChange={(event, newValue) => {
                if (newValue) {
                  setSelectedEmployee(newValue.id);
                  handleAddEmployee(newValue.id);
                  // const selectedService = services.find(
                  //   (item) => item.service === service.service
                  // );

                  // selectedService.employee = newValue.id;
                  // selectedService.price = newValue.price;
                  // selectedService.duration = newValue.duration;
                }
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder='Employee'
                  variant='standard'
                />
              )}
            />
          )}
        </Box>
        {product?.redemption ? (
          <Typography
            sx={{
              fontSize: '14px',
              color: '#5546A0',
              fontWeight: '600',
              cursor: 'pointer',
              p: 3,
              pt: 0,
              pl: 8,
            }}
            onClick={() => handleClearDiscount()}
          >
            Remove Package ({product?.redemption?.name})
          </Typography>
        ) : (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              p: 3,
              pt: 0,
              pl: 8,
              gap: 2,
            }}
          >
            {product?.membership?.length > 0 && (
              <Typography
                sx={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#5546A0',
                  cursor: 'pointer',
                }}
                onClick={() => {
                  setSelectedItem(product?.membership);
                  setSelectedDiscountType('membership');
                  setShowPackageModal(true);
                }}
              >
                Apply a membership({product?.membership?.length} available)
              </Typography>
            )}
            {product?.package?.length > 0 && (
              <Typography
                sx={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#5546A0',
                  cursor: 'pointer',
                }}
                onClick={() => {
                  setSelectedItem(product?.package);
                  setSelectedDiscountType('package');
                  setShowPackageModal(true);
                }}
              >
                Apply a package({product?.package?.length} available)
              </Typography>
            )}
            {product?.discountD?.length > 0 && (
              <Typography
                sx={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#5546A0',
                  cursor: 'pointer',
                }}
                onClick={() => {
                  setSelectedItem(product?.discountD);
                  setSelectedDiscountType('discountCode');
                  setShowPackageModal(true);
                }}
              >
                Apply a discount({product?.discountD?.length} available)
              </Typography>
            )}
            {product?.dailydeal?.length > 0 && (
              <Typography
                sx={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#5546A0',
                  cursor: 'pointer',
                }}
                onClick={() => {
                  setSelectedItem(product?.dailydeal);
                  setSelectedDiscountType('dailyDeal');
                  setShowPackageModal(true);
                }}
              >
                Apply a daily deal({product?.dailydeal?.length} available)
              </Typography>
            )}
          </Box>
        )}
        <Divider />
      </Box>
    </>
  );
};
export default ProductCheckoutComponent;

const StyledAutocomplete = styled(Autocomplete)({
  pl: { lg: 5, xs: 4 },
  alignContent: 'center',
  '&.MuiAutocomplete-root': {
    width: 'max-content',
    minWidth: '210px',
    paddingLeft: 0,
  },
  '& .MuiTypography-root': {
    fontSize: '14px',
    fontWeight: 600,
  },

  '& .MuiInputBase-root': {
    border: 'unset !important',
    borderRadius: 0,
    height: 'unset',
    padding: '5px',
  },
  '& .MuiInputBase-root:hover': {
    border: 0,
  },
  '& .MuiInputBase-input': {
    textAlign: 'center',
    padding: '0px !important',
    border: 'unset',
  },
  '& .MuiInputBase-root:focus-within': {
    border: 0,
  },
  '& .MuiInput-root::before': {
    borderBottom: 'unset',
  },
  '& .MuiInput-root:hover::before': {
    borderBottom: 'unset',
  },
  '& .MuiAutocomplete-input': {
    fontSize: '14px',
    fontWeight: 500,
    height: 'unset',
  },
  '.MuiAutocomplete-popupIndicator': {
    border: 'unset !important',
    boxShadow: 'unset !important',
  },
  '& .MuiAutocomplete-clearIndicator': {
    display: 'none',
  },
});
