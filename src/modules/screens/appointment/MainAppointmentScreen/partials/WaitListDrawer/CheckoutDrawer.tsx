import { useEffect, useState } from 'react';
import { Autocomplete, Avatar, Typography } from '@mui/material';
import { useGetAppointmentDetails } from 'apis/Appointment/AppointmentApi';
import { useGetFilteredCustomer } from 'apis/Customer/customerApi';
import { useGetSearchServiceQuery } from 'apis/Service/serviceApis';
import { atom, useAtom } from 'jotai';

import {
  Body2,
  Box,
  Button,
  Divider,
  H5,
  InputText,
} from '@flyksoft/design/components';
import { AddSquare, CloseSvg, MessageSvg, TrashSvg } from '@flyksoft/icons/svg';
import { CallSvg } from '@flyksoft/icons/svg/common/CallSvg';
import { customerQuerySearch } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';

import ProductCheckoutComponent from '../CheckoutDrawer/ProductCheckoutComponent';
import ServiceCheckoutComponent from '../CheckoutDrawer/ServiceCheckoutComponent';

export const checkoutDrawerAtom = atom('');
export const appointmentEditCheckoutAtom = atom();

export const CheckoutDrawer = () => {
  const [services, setServices] = useState([]);
  const [products, setProducts] = useState([]);
  const [appointmentEditCheckout, setAppointmentEditCheckout] = useAtom(
    appointmentEditCheckoutAtom
  );
  const [checkoutDrawer, setCheckoutDrawer] = useAtom(checkoutDrawerAtom);

  const [serviceQuery, setServiceQuery] = useState(' ');
  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [showAutoCompleteProducts, setShowAutoCompleteProducts] =
    useState(false);

  const { data: searchService } = useGetSearchServiceQuery(serviceQuery);

  const { data: appointmentDetails } = useGetAppointmentDetails(checkoutDrawer);
  const { data: customers } = useGetFilteredCustomer();
  console.log('appointmentEditCheckout', appointmentEditCheckout);
  const serviceList =
    searchService?.results
      ?.flatMap((item) => item.services)
      .map((service) => ({
        label: service.name,
        service: service.id,
      })) || [];

  const addService = (service) => {
    setServices([...services, service]);
  };

  const customersList =
    customers?.results?.map((customer) => ({
      label: customer.name,
      id: customer.id,
      phone: customer.phone,
      email: customer.email,
    })) || [];

  useEffect(() => {
    if (services.length > 0) {
      setAppointmentEditCheckout({
        ...appointmentEditCheckout,
        services: services,
      });
    }
  }, [services]);
  useEffect(() => {
    if (appointmentDetails) {
      const newServices = appointmentDetails.services.map((item) => ({
        label: item.service.name,
        service: item.service.id,
        employee: item.employee.id,
        price: item.price,
        duration: item?.duration ?? 15,
        startAt: item?.startAt ?? '10:00',
      }));

      setServices(newServices);
      setAppointmentEditCheckout({
        id: checkoutDrawer,
        customer: appointmentDetails.customer,
      });
    }
  }, [appointmentDetails]);
  return (
    <Box
      sx={{
        borderLeft: (theme) => `1px solid ${theme.palette.grey[400]}`,
        borderBottom: (theme) => `1px solid ${theme.palette.grey[400]}`,
        boxShadow: (theme) => theme.shadows[9],
        backgroundColor: (theme) => theme.palette.background.paper,
        height: 'calc(100vh - 120px)',
        overflow: 'auto',
        position: 'absolute',
        top: 110,
        right: 22,
        zIndex: 100,
        width: 390,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '0 25px 25px 0',
      }}
    >
      <Box sx={{ flex: 1 }}>
        <Box sx={{ display: 'flex', p: 3, alignItems: 'center' }}>
          <CloseSvg
            sx={{ mr: 1, width: '24px', cursor: 'pointer' }}
            onClick={() => {
              setCheckoutDrawer('');
            }}
          />
          <H5>Checkout</H5>
        </Box>
        <Divider />
        <Box sx={{ pt: 1 }}>
          {!appointmentEditCheckout?.customer?.id ? (
            <Autocomplete
              disablePortal
              value={
                customersList.find(
                  (item) => item.id === appointmentEditCheckout?.customer?.id
                )?.label
              }
              id='combo-box-demo'
              options={customersList}
              sx={{
                mt: 2,
                px: { lg: 3, xs: 4 },
                alignContent: 'center',
                '& .MuiInputBase-input': {
                  fontWeight: '500 !important',
                  fontSize: '14px',
                },
                '& .MuiOutlinedInput-root': {
                  padding: 0,
                  paddingLeft: '8px',
                },
              }}
              onChange={(event, newValue) => {
                if (newValue) {
                  // setCustomer(newValue.id);
                  setAppointmentEditCheckout({
                    ...appointmentEditCheckout,
                    customer: newValue,
                  });
                }
              }}
              renderOption={(props, option) => (
                <Box
                  component='li'
                  {...props}
                  sx={{
                    mb: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start !important',
                    backgroundColor: '##F7F7F9',
                  }}
                >
                  <Body2 sx={{ fontSize: '14px', fontWeight: '500' }}>
                    {option.label}
                  </Body2>
                  <Body2
                    sx={{
                      fontSize: '12px',
                      fontWeight: '500',
                      color: '#808080',
                    }}
                  >
                    {option.phone}
                  </Body2>
                </Box>
              )}
              renderInput={(params) => (
                <InputText
                  {...params}
                  onChange={(e) => {
                    setCustomerFilter({
                      ...customerFilter,
                      query: e.target.value,
                    });
                  }}
                  placeholder='Search customer...'
                  sx={{
                    '& .MuiAutocomplete-endAdornment': {
                      display: 'none',
                    },
                  }}
                />
              )}
            />
          ) : (
            <>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 3,
                  p: 3,
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <Avatar
                    sx={{
                      width: 66,
                      height: 66,
                      mr: 2,
                    }}
                    alt='customer'
                  />
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1,
                      }}
                    >
                      <Body2 sx={{ fontSize: '16px', fontWeight: '600' }}>
                        {appointmentEditCheckout?.customer?.firstName
                          ? `${appointmentEditCheckout?.customer?.firstName} ${appointmentEditCheckout?.customer?.lastName}`
                          : appointmentEditCheckout?.customer?.label}
                      </Body2>
                    </Box>
                    <TrashSvg
                      fill='#808080'
                      onClick={() =>
                        setAppointmentEditCheckout({
                          ...appointmentEditCheckout,
                          customer: {
                            label: '',
                            id: '',
                          },
                        })
                      }
                    />
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <MessageSvg />
                  <Body2
                    sx={{
                      fontSize: '14px',
                      fontWeight: '500',
                    }}
                  >
                    {appointmentEditCheckout?.customer?.email}
                  </Body2>
                </Box>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <CallSvg />
                  <Body2
                    sx={{
                      fontSize: '14px',
                      fontWeight: '500',
                    }}
                  >
                    {appointmentEditCheckout?.customer?.phone?.prefix
                      ? `${appointmentEditCheckout?.customer?.phone?.prefix} ${appointmentEditCheckout?.customer?.phone?.number}`
                      : appointmentEditCheckout?.customer?.phone}
                  </Body2>
                </Box>
              </Box>
              <Divider />
            </>
          )}
        </Box>
        <Box>
          {services.map((service, index) => {
            return (
              <ServiceCheckoutComponent
                key={index}
                service={service}
                index={index}
                services={services}
                setServices={setServices}
              />
            );
          })}
          {showAutocomplete ? (
            <Autocomplete
              disablePortal
              // value={serviceList.find((item) => item.id === service)?.label}
              id='combo-box-demo'
              options={serviceList}
              sx={{
                mt: 2,
                px: { lg: 3, xs: 4 },
                alignContent: 'center',
                '& .MuiInputBase-input': {
                  fontWeight: '500 !important',
                  fontSize: '14px',
                },

                '& .MuiOutlinedInput-root': {
                  padding: 0,
                  paddingLeft: '8px',
                },
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              onChange={(event, newValue) => {
                if (newValue) {
                  setShowAutocomplete(false);
                  addService(newValue);
                }
              }}
              renderInput={(params) => (
                <InputText
                  {...params}
                  value={serviceQuery}
                  onChange={(e) => setServiceQuery(e.target.value)}
                  placeholder='Search service...'
                  sx={{
                    '& .MuiAutocomplete-endAdornment': {
                      display: 'none',
                    },
                  }}
                />
              )}
            />
          ) : (
            <Box
              display='flex'
              sx={{ mt: 1, pl: 3, pt: 1 }}
              flexDirection='row'
              onClick={() => setShowAutocomplete(true)}
            >
              <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
              <Body2
                alignItems='center'
                justifyContent='center'
                display='flex'
                sx={{
                  ml: 1,
                  color: (theme: any) => theme.palette.primary.main,
                  cursor: 'pointer',
                }}
              >
                Add Service
              </Body2>
            </Box>
          )}
        </Box>
        {/* ///////////////////////////////////////////////////////////////// */}
        <Box>
          {products.map((service, index) => {
            return (
              <ProductCheckoutComponent
                key={index}
                service={service}
                index={index}
                services={services}
                setServices={setServices}
              />
            );
          })}
          {showAutoCompleteProducts ? (
            <Autocomplete
              disablePortal
              // value={serviceList.find((item) => item.id === service)?.label}
              id='combo-box-demo'
              options={serviceList}
              sx={{
                mt: 2,
                px: { lg: 3, xs: 4 },
                alignContent: 'center',
                '& .MuiInputBase-input': {
                  fontWeight: '500 !important',
                  fontSize: '14px',
                },

                '& .MuiOutlinedInput-root': {
                  padding: 0,
                  paddingLeft: '8px',
                },
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              onChange={(event, newValue) => {
                if (newValue) {
                  setShowAutocomplete(false);
                  addService(newValue);
                }
              }}
              renderInput={(params) => (
                <InputText
                  {...params}
                  value={serviceQuery}
                  onChange={(e) => setServiceQuery(e.target.value)}
                  placeholder='Search service...'
                  sx={{
                    '& .MuiAutocomplete-endAdornment': {
                      display: 'none',
                    },
                  }}
                />
              )}
            />
          ) : (
            <Box
              display='flex'
              sx={{ mt: 1, pl: 3, pt: 1 }}
              flexDirection='row'
              onClick={() => setShowAutoCompleteProducts(true)}
            >
              <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
              <Body2
                alignItems='center'
                justifyContent='center'
                display='flex'
                sx={{
                  ml: 1,
                  color: (theme: any) => theme.palette.primary.main,
                  cursor: 'pointer',
                }}
              >
                Add Product
              </Body2>
            </Box>
          )}
        </Box>
      </Box>

      <Divider sx={{ mt: 3 }} />
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography fontSize={14} fontWeight={600}>
            Subtotal
          </Typography>
          <Typography fontSize={14} fontWeight={600}>
            AED 00.00
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            gap: 2,
            width: '100%',
            backgroundColor: 'white',
            position: 'sticky',
            bottom: 0,
          }}
        >
          <Button
            sx={{
              borderRadius: '10px !important',
              px: 4,
              width: '100%',
              height: '51px',
            }}
            variant='contained'
          >
            Payment
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
