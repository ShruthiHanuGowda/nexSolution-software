import { useState } from 'react';
import { Avatar } from '@mui/material';
import { useGetFilteredCustomer } from 'apis/Customer/customerApi';
import { useAtom } from 'jotai';

import {
  Autocomplete,
  Body2,
  Box,
  Divider,
  InputText,
} from '@flyksoft/design/components';
import { AddSquare, MessageSvg, TrashSvg } from '@flyksoft/icons/svg';
import { CallSvg } from '@flyksoft/icons/svg/common/CallSvg';
import { customerQuerySearch } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';

import { waitlistFilterAtom } from '../../WaitListDrawer';
const SearchandShowCustomer = ({ setShowAddCustomer }) => {
  const [customer, setCustomer] = useState();
  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);
  const [waitlistFilter, setWaitlistFilter] = useAtom(waitlistFilterAtom);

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
      {!customer?.label ? (
        <>
          <Autocomplete
            disablePortal
            value={customersList.find((item) => item.id === customer)?.label}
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
                setCustomer(newValue);
                setWaitlistFilter({
                  ...waitlistFilter,
                  customer: newValue.id,
                });
              }
            }}
            renderOption={(props, option) => (
              <Box
                component='li'
                {...props}
                sx={{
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
          <Box
            display='flex'
            sx={{ mt: 1, pl: 3, mb: 1 }}
            flexDirection='row'
            onClick={() => setShowAddCustomer(true)}
          >
            <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
            <Body2
              alignItems='center'
              justifyContent='center'
              display='flex'
              fontSize='14px'
              sx={{
                ml: 1,
                mb: 1,
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
              }}
            >
              Add New Customer
            </Body2>
          </Box>
        </>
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
                    {customer?.label}
                  </Body2>
                  {/* <Body2
                        sx={{
                          fontSize: '12px',
                          fontWeight: '500',
                          color: '#808080',
                        }}
                      >
                        New Customer
                      </Body2> */}
                </Box>
                <TrashSvg
                  sx={{
                    width: '20px',
                    height: '20px',
                  }}
                  fill='#808080'
                  onClick={
                    () => {
                      setCustomer(null);
                      setWaitlistFilter({
                        ...waitlistFilter,
                        customer: '',
                      });
                    }
                    // setAppointmentInfo({
                    //   ...appointmentInfo,
                    //   customer: {
                    //     label: '',
                    //     id: '',
                    //   },
                    // })
                  }
                />
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <MessageSvg
                sx={{
                  width: '16px',
                  height: '16px',
                }}
              />
              <Body2
                sx={{
                  fontSize: '14px',
                  fontWeight: '500',
                }}
              >
                {customer?.email}
              </Body2>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <CallSvg
                sx={{
                  width: '16px',
                  height: '16px',
                }}
              />
              <Body2
                sx={{
                  fontSize: '14px',
                  fontWeight: '500',
                }}
              >
                {customer?.phone}
              </Body2>
            </Box>
          </Box>
          <Divider />
        </>
      )}
    </Box>
  );
};

export default SearchandShowCustomer;
