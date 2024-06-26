import { useState } from 'react';
import ExpandLess from '@mui/icons-material/ExpandLess';
import {
  Autocomplete,
  Box,
  CircularProgress,
  Collapse,
  Divider,
  Input,
  List,
  ListItemButton,
  styled,
  TextField,
  Typography,
} from '@mui/material';
import {
  useAddInvoiceServiceTip,
  useClearInvoiceDiscount,
  useDeleteInvoiceItem,
  useUpdateInvoiceEmployee,
} from 'apis/Invoice/invoiceApi';
import { useGetServicesEmployeeQuery } from 'apis/Service/serviceApis';
import { useSetAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components';
import { ArrowRight, TrashSvg } from '@flyksoft/icons/svg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import { ApplyItemtoServiceModal } from './ApplyItemtoServiceModal';
import { ApplyUsePointModal } from './ApplyUsePointModal';
import { ChangePriceModal } from './ChangePriceModal';

const ServiceCheckoutComponent = ({ service, invoiceId }) => {
  const [tip, setTip] = useState(service?.tip);
  const [open, setOpen] = useState(false);
  const [openUsePointModal, setUsePointModal] = useState(false);
  const [openPriceModal, setOpenPriceModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState([]);
  const [showPackageModal, setShowPackageModal] = useState(false);
  const [selectedDiscountType, setSelectedDiscountType] = useState('');
  const { mutate: updateInvoiceTip, isLoadingTip } = useAddInvoiceServiceTip(
    invoiceId,
    service?.id
  );
  const setAlert = useSetAtom(alertAtom);
  const [selectedEmployee, setSelectedEmployee] = useState(
    service?.employee?.id
  );
  const deleteInvoiceService = useDeleteInvoiceItem(invoiceId, 'service');
  const clearDiscount = useClearInvoiceDiscount(
    invoiceId,
    'service',
    service?.id
  );

  const { data: servicesEmployee, isLoading } = useGetServicesEmployeeQuery(
    service?.service?.id,
    ''
  );
  const updateServiceEmployee = useUpdateInvoiceEmployee(
    invoiceId,
    'service',
    service?.id
  );

  const employeesList =
    servicesEmployee?.results?.map((item) => ({
      label: item?.name,
      id: item?.id,
      duration: item?.duration,
      price: item?.price,
    })) || [];

  const handleDelete = () => {
    deleteInvoiceService.mutate(service?.id, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Service successfully deleted!',
          severity: 'success',
        });
      },
    });
  };

  const handleTip = (tipValue: string) => {
    updateInvoiceTip.mutate(tipValue);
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

  const handleClick = () => {
    setOpen(!open);
  };

  const handleAddEmployee = (employeeId) => {
    updateServiceEmployee.mutate(employeeId, {
      onSuccess: () => {
        setAlert({
          open: true,
          message: 'Service employee successfully updated!',
          severity: 'success',
        });
      },
    });
  };

  return (
    <>
      <ChangePriceModal
        service={service}
        open={openPriceModal}
        onClose={() => setOpenPriceModal(false)}
        invoiceId={invoiceId}
        serviceId={service?.id}
      />
      <ApplyItemtoServiceModal
        service={service}
        open={showPackageModal}
        onClose={() => setShowPackageModal(false)}
        invoiceId={invoiceId}
        serviceId={service?.id}
        selectedItem={selectedItem}
        discountType={selectedDiscountType}
        itemType='service'
      />
      <ApplyUsePointModal
        open={openUsePointModal}
        onClose={() => setUsePointModal(false)}
        invoiceId={invoiceId}
        serviceId={service?.id}
        usePoint={service?.usePoints}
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
                  {service?.service?.name}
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
                  {service.actualPrice !== service.discountedPrice ? (
                    <>
                      <span
                        style={{
                          textDecoration: 'line-through',
                          marginRight: '8px',
                        }}
                      >
                        AED {service.actualPrice}
                      </span>
                      AED {Number(service.discountedPrice).toFixed(2)}
                    </>
                  ) : (
                    `AED ${Number(service.discountedPrice).toFixed(2)}`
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
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                  <Body2 sx={{ fontSize: '12px', color: '#808080', mr: 1 }}>
                    Price
                  </Body2>
                  <Typography fontSize={14} fontWeight={500} color='#101010'>
                    AED {service.discountedPrice}
                  </Typography>
                </Box>
              </Box>
              <Box onClick={() => setOpenPriceModal(true)}>
                <Typography fontSize={12} fontWeight={500} color='#5546A0'>
                  Change price
                </Typography>
              </Box>
            </Box>
          </Collapse>
        </List>
        <Box
          sx={{ display: 'flex', gap: 1, mb: 1, alignItems: 'center', pl: 8 }}
        >
          <Typography sx={{ fontSize: '12px', color: '#808080' }}>
            with
          </Typography>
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
        <Box
          sx={{ display: 'flex', gap: 1, mb: 3, alignItems: 'center', pl: 8 }}
        >
          <Typography sx={{ fontSize: '12px', color: '#808080', mr: 2 }}>
            tip
          </Typography>

          <Input
            type='number'
            inputProps={{
              min: 0,
            }}
            sx={{
              width: '108px',
              fontSize: '14px',
              fontWeight: '500',
              textAlign: 'center',
              input: {
                width: '100px',
                textAlign: 'center',
              },
              '& .MuiInputBase-root': {
                width: '108px',
                height: '30px',
              },
              '& .MuiInputBase-input': {
                '&::-webkit-inner-spin-button': {
                  appearance: 'none',
                },
                '&::-webkit-outer-spin-button': {
                  appearance: 'none',
                },
                appearance: 'none',
              },
              appearance: 'none',
            }}
            value={tip}
            onChange={(e) => {
              setTip(e.target.value);
              handleTip(e.target.value);
            }}
          />
        </Box>
        {service?.redemption ? (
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
            Remove{' '}
            {service?.redemption?.discountType === 'discountD'
              ? 'Discount'
              : service?.redemption?.discountType === 'package'
                ? 'Package'
                : service?.redemption?.discountType === 'membership'
                  ? 'Membership'
                  : 'Daily deal'}{' '}
            ({service?.redemption?.name})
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
            {service?.membership?.length > 0 && (
              <Typography
                sx={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#5546A0',
                  cursor: 'pointer',
                }}
                onClick={() => {
                  setSelectedItem(service?.membership);
                  setSelectedDiscountType('membership');
                  setShowPackageModal(true);
                }}
              >
                Apply a membership({service?.membership?.length} available)
              </Typography>
            )}
            {service?.package?.length > 0 && (
              <Typography
                sx={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#5546A0',
                  cursor: 'pointer',
                }}
                onClick={() => {
                  setSelectedItem(service?.package);
                  setSelectedDiscountType('package');
                  setShowPackageModal(true);
                }}
              >
                Apply a package({service?.package?.length} available)
              </Typography>
            )}
            {service?.discountD?.length > 0 && (
              <Typography
                sx={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#5546A0',
                  cursor: 'pointer',
                }}
                onClick={() => {
                  setSelectedItem(service?.discountD);
                  setSelectedDiscountType('discountCode');
                  setShowPackageModal(true);
                }}
              >
                Apply a discount code({service?.discountD?.length} available)
              </Typography>
            )}
            {service?.dailydeal?.length > 0 && (
              <Typography
                sx={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#5546A0',
                  cursor: 'pointer',
                }}
                onClick={() => {
                  setSelectedItem(service?.dailydeal);
                  setSelectedDiscountType('dailyDeal');
                  setShowPackageModal(true);
                }}
              >
                Apply a daily deal({service?.dailydeal?.length} available)
              </Typography>
            )}
            {service?.usePoints?.id && (
              <Typography
                sx={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#5546A0',
                  cursor: 'pointer',
                }}
                onClick={() => {
                  setUsePointModal(true);
                }}
              >
                Apply a use point
              </Typography>
            )}
          </Box>
        )}
        <Divider />
      </Box>
    </>
  );
};
export default ServiceCheckoutComponent;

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
