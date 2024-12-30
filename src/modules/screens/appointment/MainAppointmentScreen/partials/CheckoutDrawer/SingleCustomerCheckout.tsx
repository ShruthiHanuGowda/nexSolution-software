import { Autocomplete, Avatar, createFilterOptions } from '@mui/material';
import { useGetSearchCustomers } from 'apis/Customer/customerApi';
import {
  useGetInvoiceDetail,
  useUpdateInvoiceCustomer,
} from 'apis/Invoice/invoiceApi';
import { useSetAtom } from 'jotai';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Body2, Box, Divider, InputText } from '@flyksoft/design/components';
import { AddSquare, MessageSvg, TrashSvg } from '@flyksoft/icons/svg';
import { CallSvg } from '@flyksoft/icons/svg/common/CallSvg';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

import AddNewCustomer from '../WaitListDrawer/NewEntryWaitlist/AddNewCustomerDirectCheckout';

const SingleCustomerCheckout = ({ invoiceId }) => {
  const [showCustomerAutocomplete, setShowCustomerAutocomplete] =
    useState(false);
  const [showAddCustomer, setShowAddCustomer] = useState(true);
  const [showAddNewCustomer, setShowAddNewCustomer] = useState(false);
  const [searchCustomerPhrase, setSearchCustomerPhrase] = useState(' ');

  const { t } = useTranslation();

  const setAlert = useSetAtom(alertAtom);

  const { data: customers } = useGetSearchCustomers(searchCustomerPhrase);

  const { data: invoiceDetails } = useGetInvoiceDetail(invoiceId);

  const updateInvoiceCustomer = useUpdateInvoiceCustomer(invoiceId);

  const customersList =
    customers?.results?.map((customer) => ({
      label: customer.name,
      id: customer.id,
      email: customer.email,
      phone: customer.phone,
    })) || [];

  const filterOptions = createFilterOptions({
    matchFrom: 'any',
    stringify: (option) => `${option.label} ${option.phone}`,
  });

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

  if (showAddCustomer) {
    return (
      <Box
        display='flex'
        sx={{ mt: 1, pl: 3, pt: 1 }}
        flexDirection='row'
        onClick={() => {
          setShowAddCustomer(false);
          setShowCustomerAutocomplete(true);
        }}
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
          {t('Add Customer')}
        </Body2>
      </Box>
    );
  }
  return (
    <Box sx={{ pt: 1 }}>
      {showAddNewCustomer ? (
        <AddNewCustomer onClose={() => setShowAddNewCustomer(false)} />
      ) : showCustomerAutocomplete ? (
        <Autocomplete
          disablePortal
          filterOptions={filterOptions}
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
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start !important',
                backgroundColor: '#F7F7F9',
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
                setSearchCustomerPhrase(e.target.value);
              }}
              placeholder={t('Search customer')}
              sx={{
                '& .MuiAutocomplete-endAdornment': {
                  display: 'none',
                },
              }}
            />
          )}
          noOptionsText={
            <Box
              display='flex'
              flexDirection='row'
              onClick={() => setShowAddNewCustomer(true)}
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
                {t('Add Customer')}
              </Body2>
            </Box>
          }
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
                  {invoiceDetails?.customer?.firstName ? (
                    <Body2 sx={{ fontSize: '16px', fontWeight: '600' }}>
                      {invoiceDetails?.customer?.firstName}{' '}
                      {invoiceDetails?.customer?.lastName}
                    </Body2>
                  ) : (
                    <Body2 sx={{ fontSize: '16px', fontWeight: '600' }}>
                      {t('Walk in')}
                    </Body2>
                  )}
                </Box>
                <TrashSvg
                  fill='#808080'
                  onClick={() => setShowCustomerAutocomplete(true)}
                  sx={{
                    width: '20px',
                    height: '20px',
                  }}
                />
              </Box>
            </Box>
            {invoiceDetails?.customer?.email && (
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
                  {invoiceDetails?.customer?.email}
                </Body2>
              </Box>
            )}
            {invoiceDetails?.customer?.phone?.number && (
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
                  {invoiceDetails?.customer?.phone?.prefix}{' '}
                  {invoiceDetails?.customer?.phone?.number}
                </Body2>
              </Box>
            )}
          </Box>
          <Divider />
        </>
      )}
    </Box>
  );
};

export default SingleCustomerCheckout;
