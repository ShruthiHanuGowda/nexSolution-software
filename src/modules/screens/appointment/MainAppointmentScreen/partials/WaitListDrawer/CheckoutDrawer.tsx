import { useEffect, useState } from 'react';
import { Typography } from '@mui/material';
import { useGetAppointmentDetails } from 'apis/Appointment/AppointmentApi';
import { atom, useAtom } from 'jotai';

import { Box, Button, Divider, H5 } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

import CustomerCheckout from '../CheckoutDrawer/CustomerCheckout';
import ServicesCheckout from '../CheckoutDrawer/ServicesCheckout';

export const checkoutDrawerAtom = atom('');
export const appointmentEditCheckoutAtom = atom();

export const CheckoutDrawer = () => {
  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);

  const [appointmentEditCheckout, setAppointmentEditCheckout] = useAtom(
    appointmentEditCheckoutAtom
  );
  const [showAutoCompleteProducts, setShowAutoCompleteProducts] =
    useState(false);

  const [checkoutDrawer, setCheckoutDrawer] = useAtom(checkoutDrawerAtom);

  const { data: appointmentDetails } = useGetAppointmentDetails(checkoutDrawer);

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
        duration: item?.duration,
        startAt: item?.startAt,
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
        <CustomerCheckout />
        <ServicesCheckout services={services} setServices={setServices} />

        {/* ///////////////////////////////////////////////////////////////// */}
        {/* <Box>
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
                  // setShowAutocomplete(false);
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
        </Box> */}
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
