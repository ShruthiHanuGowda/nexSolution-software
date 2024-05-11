import { Autocomplete, Avatar } from '@mui/material';
import { useGetFilteredCustomer } from 'apis/Customer/customerApi';
import { useAtom } from 'jotai';

import { Body2, Box, Divider, InputText } from '@flyksoft/design/components';
import { MessageSvg, TrashSvg } from '@flyksoft/icons/svg';
import { CallSvg } from '@flyksoft/icons/svg/common/CallSvg';
import { customerQuerySearch } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';

import { appointmentEditCheckoutAtom } from '../WaitListDrawer/CheckoutDrawer';

const CustomerCheckout = () => {
  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);
  const [appointmentEditCheckout, setAppointmentEditCheckout] = useAtom(
    appointmentEditCheckoutAtom
  );
  const { data: customers } = useGetFilteredCustomer();

  const customersList =
    customers?.results?.map((customer) => ({
      label: customer.name,
      id: customer.id,
      phone: customer.phone,
      email: customer.email,
    })) || [];

  return (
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
  );
};

export default CustomerCheckout;
