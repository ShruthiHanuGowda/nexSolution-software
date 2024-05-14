import { useState } from 'react';
import { Autocomplete, Avatar } from '@mui/material';
import { useGetFilteredCustomer } from 'apis/Customer/customerApi';
import {
  useGetInvoiceDetail,
  useUpdateInvoiceCustomer,
} from 'apis/Invoice/invoiceApi';
import { useAtom, useSetAtom } from 'jotai';

import { Body2, Box, Divider, InputText } from '@flyksoft/design/components';
import { MessageSvg, TrashSvg } from '@flyksoft/icons/svg';
import { CallSvg } from '@flyksoft/icons/svg/common/CallSvg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { customerQuerySearch } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';

const CustomerCheckout = ({ invoiceId }) => {
  const [showCustomerAutocomplete, setShowCustomerAutocomplete] =
    useState(false);
  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);

  const setAlert = useSetAtom(alertAtom);

  const { data: customers } = useGetFilteredCustomer();
  const { data: invoiceDetails } = useGetInvoiceDetail(invoiceId);

  const updateInvoiceCustomer = useUpdateInvoiceCustomer(invoiceId);

  const customersList =
    customers?.results?.map((customer) => ({
      label: customer.name,
      id: customer.id,
      email: customer.email,
    })) || [];

  const handleUpdateCustomer = (customerID) => {
    updateInvoiceCustomer.mutate(
      {
        customer: customerID,
      },
      {
        onSuccess: () => {
          setAlert({
            open: true,
            message: 'Customer Updated!',
            severity: 'success',
          });
          setShowCustomerAutocomplete(false);
        },
      }
    );
  };
  return (
    <Box sx={{ pt: 1 }}>
      {showCustomerAutocomplete ? (
        <Autocomplete
          disablePortal
          value={
            customersList.find(
              (item) => item.id === invoiceDetails?.customer?.id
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
            handleUpdateCustomer(newValue.id);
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
                    {invoiceDetails?.customer?.firstName}{' '}
                    {invoiceDetails?.customer?.lastName}
                  </Body2>
                </Box>
                <TrashSvg
                  fill='#808080'
                  onClick={() => setShowCustomerAutocomplete(true)}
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
                {invoiceDetails?.customer?.email}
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
                {invoiceDetails?.customer?.phone?.prefix}{' '}
                {invoiceDetails?.customer?.phone?.number}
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
