import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetSearchCustomers } from 'apis/Customer/customerApi';

import {
  Autocomplete,
  Body2,
  Box,
  InputText,
} from '@flyksoft/design/components';
import { AddSquare } from '@flyksoft/icons/svg';
// import { appointmentAtom } from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/MainAppointmentScreen';

const SearchShowCustomer = ({
  customer,
  setCustomer,
  setShowAddCustomer,
  newValue,
}: any) => {
  const { t } = useTranslation();
  // const [customerInfo, setcustomerInfo] = useAtom(appointmentAtom);
  const [customerFilter, setCustomerFilter] = useState<any>({
    query: undefined,
  });
  // const { data: customers } = useGetFilteredCustomer();
  const { data: customers, refetch } = useGetSearchCustomers(
    String(customerFilter.query || '')
  );
  const [inputValue, setInputValue] = useState('');
  const customersList =
    customers?.results?.map(
      (customer: {
        name: any;
        id: any;
        phone: any;
        email: any;
        membership: any;
      }) => ({
        label: customer.name,
        id: customer.id,
        phone: customer.phone,
        email: customer.email,
        membership: customer.membership,
      })
    ) || [];
  useEffect(() => {
    // console.log(newValue, customer, customers);

    if (newValue) {
      setInputValue(
        customersList.find((item: any) => item.id === newValue)?.label
      );
    } else {
      // setCustomerFilter({ ...customerFilter, query: '' });
      setInputValue(
        customersList.find((item: any) => item.id === customer)?.label
      );
    }
  }, [customers]);

  useEffect(() => {
    if (newValue) {
      setCustomerFilter({ ...customerFilter, query: newValue });
    }
    refetch();
  }, [newValue]);
  return (
    <Box sx={{ pt: '0px', mb: '40px', mt: 0 }}>
      <Autocomplete
        disablePortal
        value={
          inputValue
          // ?
          // : customersList.find((item: any) => item.id === customer)?.label
        }
        id='combo-box-demo'
        options={customersList}
        sx={{
          mt: 1,
          px: { lg: 0, xs: 0 },

          '& .MuiInputBase-input': {
            fontWeight: '500 !important',
            fontSize: '14px',
          },
          '& .MuiOutlinedInput-root': {
            padding: 0,
            paddingLeft: '0px',
          },
        }}
        onChange={(event, newdata: any) => {
          if (newdata) {
            setCustomer(newdata?.id);
          }
        }}
        renderInput={(params) => (
          <InputText
            {...params}
            onChange={(e) => {
              setCustomerFilter({
                ...customerFilter,
                query: e.target.value,
              });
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
            // sx={{ mt: 1, pl: 3, pt: 1 }}
            flexDirection='row'
            onClick={setShowAddCustomer}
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
              Add Customer
            </Body2>
          </Box>
        }
        renderOption={(props, option: any) => (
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
      />
    </Box>
  );
};

export default SearchShowCustomer;
