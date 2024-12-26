import {
  Body2,
  Box,
  Divider,
  InputText
} from '@flyksoft/design/components';
import { AddSquare, AwardSvg, MessageSvg, TrashSvg } from '@flyksoft/icons/svg';
import { CallSvg } from '@flyksoft/icons/svg/common/CallSvg';
import { customerQuerySearch } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';
import { Autocomplete, Avatar, createFilterOptions, Typography } from '@mui/material';
import { SearchCustomerSummaryDetailsResponse, useGetSearchCustomers } from 'apis/Customer/customerApi';
import { useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { appointmentAtom } from '../../MainAppointmentScreen';
import { appointmentEditInfoAtom } from '../AppointmentEditDrawer';

export interface IAppointmentCustomer {
  id: string | null,
  image?: string | null,
  label: string,
  phone?: string,
  email?: string,
  membership?: SearchCustomerSummaryDetailsResponse['results'][0]['membership'],
}
const SearchShowCustomerAppointment = ({
  customer,
  setCustomer,
  setShowAddCustomer,
  onChange,
}: { customer: any, setCustomer: any, setShowAddCustomer: any, onChange?: (val: IAppointmentCustomer | null) => void }) => {
  const [searchCustomerPhrase, setSearchCustomerPhrase] = useState(' ');
  const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);
  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);
  const { data: customers } = useGetSearchCustomers(searchCustomerPhrase);
  const customersList: IAppointmentCustomer[] = [
    { label: 'Walk In', id: null },
    ...(customers?.results?.map((customer) => ({
      label: customer.name,
      id: customer.id,
      phone: customer.phone,
      email: customer.email,
      membership: customer.membership,
    })) || []),
  ];
  const filterOptions = createFilterOptions({
    matchFrom: 'any',
    stringify: (option: IAppointmentCustomer) => `${option.label} ${option.phone}`,
  });
  useEffect(() => {
    console.log("Updated appointmentInfo:", appointmentInfo);
  }, [appointmentInfo]);

  const [appointmentEditInfo, setAppointmentEditInfo] = useAtom(
    appointmentEditInfoAtom
  );

  console.log("new appointment search appointmentInfo", !appointmentInfo?.customer?.label, !appointmentEditInfo?.customer?.id);

  return (
    <Box sx={{ pt: 1 }}>
      {appointmentEditInfo?.customer?.label ?
        (
          <Autocomplete
            disablePortal
            filterOptions={filterOptions}
            value={customersList.find((item) => item.id === customer) || null}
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
            onChange={(e, newValue) => {
              if (newValue) {
                // Ensure phone is always a string (default to '' if undefined)
                const updatedCustomer = {
                  ...newValue,
                  phone: newValue.phone ?? '', // Default to an empty string if phone is undefined
                  id: newValue.id ?? '', // Ensure id is also a string, in case it's null
                };

                onChange?.(updatedCustomer);  // Pass the updated customer object to parent handler
                setCustomer(updatedCustomer.id); // Set only the id (as string)
                setAppointmentEditInfo({
                  ...appointmentEditInfo,
                  customer: {
                    id: updatedCustomer.id,
                    label: "",
                    phone: "",
                    email: "",
                  },// Store the updated customer info
                });
              } else {
                // If no customer is selected (null), reset the customer info
                setCustomer(null);
                setAppointmentEditInfo({
                  ...appointmentEditInfo,
                  customer: {
                    label: "",
                    id: "",
                    phone: "",
                    email: "",
                  },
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
            noOptionsText={
              <Box
                display='flex'
                // sx={{ mt: 1, pl: 3, pt: 1 }}
                flexDirection='row'
                onClick={() => setShowAddCustomer(true)}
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
          />
        )
        : (
          <>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
                px: 3,
                pb: 2,
                pt: 1,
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
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Body2 sx={{ fontSize: '16px', fontWeight: '600' }}>
                      {appointmentEditInfo?.customer?.label}
                    </Body2>
                  </Box>
                  <TrashSvg
                    sx={{
                      width: '20px',
                      height: '20px',
                    }}
                    fill='#808080'
                    onClick={() => {
                      onChange?.(null);
                      setSearchCustomerPhrase(' ');
                      setAppointmentEditInfo({
                        ...appointmentEditInfo,
                        customer: {
                          label: '',
                          id: '',
                          phone: '',
                          email: ""
                        },
                        services: [],
                      })
                    }
                    }
                  />
                </Box>
              </Box>
              {(appointmentInfo?.customer?.membership?.length ?? 0) > 0 ? (
                appointmentInfo?.customer?.membership?.map((item) => (
                  <Box
                    key={item?.id}
                    sx={{
                      border: '1.5px solid #C0C0C0',
                      borderRadius: '5px',
                      p: 2,
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <Box
                      sx={{ display: 'flex', justifyContent: 'space-between' }}
                    >
                      <Typography fontSize={14} fontWeight={600}>
                        {item?.name}
                      </Typography>
                      <AwardSvg />
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box
                        sx={{
                          mr: 1,
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          backgroundColor: '#1B9F47',
                        }}
                      />
                      <Typography fontSize={12} fontWeight={500} color='#808080'>
                        Active | {item?.expiresOn}
                      </Typography>
                    </Box>
                  </Box>
                ))
              ) : (
                <>
                  {appointmentEditInfo?.customer?.email && (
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
                        {appointmentEditInfo?.customer?.email}
                      </Body2>
                    </Box>
                  )}
                  {appointmentEditInfo?.customer?.phone && (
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
                        {appointmentEditInfo?.customer?.phone}
                      </Body2>
                    </Box>
                  )}
                </>
              )}
            </Box>
            <Divider />
          </>
        )}
    </Box>
  );
};

export default SearchShowCustomerAppointment;
