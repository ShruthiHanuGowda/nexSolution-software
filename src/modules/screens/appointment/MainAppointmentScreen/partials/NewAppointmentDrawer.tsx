import { useState } from 'react';
import { Avatar } from '@mui/material';
import { useCreateAppointment } from 'apis/Appointment/AppointmentApi';
import { useGetFilteredCustomer } from 'apis/Customer/customerApi';
import { useAtom } from 'jotai';

import {
  Autocomplete,
  Body2,
  Box,
  Button,
  Divider,
  H5,
  InputText,
} from '@flyksoft/design/components';
import { CloseSvg, MessageSvg, TrashSvg } from '@flyksoft/icons/svg';
import { CallSvg } from '@flyksoft/icons/svg/common/CallSvg';
import { customerQuerySearch } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';

import { appointmentAtom } from '../MainAppointmentScreen';

import AppointmentServices from './AppointmentServices';

type TimeBlockDrawerProps = {
  onClose: () => void;
  timeInfo: any;
};
export const NewAppointmentDrawer = (props: TimeBlockDrawerProps) => {
  const createAppointment = useCreateAppointment();
  const [service, setService] = useState();
  const [customer, setCustomer] = useState();
  const [note, setNote] = useState('');
  const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);

  console.log('customer', customer, appointmentInfo);
  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);

  const { data: customers } = useGetFilteredCustomer();

  const customersList =
    customers?.results?.map((customer) => ({
      label: customer.name,
      id: customer.id,
      phone: customer.phone,
      email: customer.email,
    })) || [];

  const handleBook = () => {
    createAppointment.mutate({
      customer: customer,
      note: note,
      date: props?.timeInfo?.startStr,
      services: [
        {
          service: service,
          employee: '65cca4ffeb2348638dd596d0',
          // resource: 'string',
          duration: 30,
          price: 0,
          startAt: '12:00:00',
        },
      ],
    });
  };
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
              props.onClose();
            }}
          />
          <H5>New Appointment</H5>
        </Box>
        <Divider />

        <Box sx={{ pt: 1 }}>
          {!appointmentInfo?.customer?.label ? (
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
                  setCustomer(newValue.id);
                  setAppointmentInfo({
                    ...appointmentInfo,
                    customer: newValue,
                  });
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
                sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 3 }}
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
                      sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}
                    >
                      <Body2 sx={{ fontSize: '16px', fontWeight: '600' }}>
                        {appointmentInfo?.customer?.label}
                      </Body2>
                      <Body2
                        sx={{
                          fontSize: '12px',
                          fontWeight: '500',
                          color: '#808080',
                        }}
                      >
                        New Customer
                      </Body2>
                    </Box>
                    <TrashSvg
                      fill='#808080'
                      onClick={() =>
                        setAppointmentInfo({
                          ...appointmentInfo,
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
                    {appointmentInfo?.customer?.email}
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
                    {appointmentInfo?.customer?.phone}
                  </Body2>
                </Box>
              </Box>
              <Divider />
            </>
          )}
        </Box>

        <AppointmentServices service={service} setService={setService} />

        <InputText
          sx={{
            pt: 2,
            mt: 2,
            px: { lg: 3, xs: 4 },
          }}
          size='small'
          variant='outlined'
          value={note}
          placeholder='Add an appointment note'
          onChange={(e) => setNote(e.target.value)}
        />
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}>
        <Button onClick={() => props.onClose()} variant='outlined'>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          onClick={handleBook}
        >
          Book
        </Button>
      </Box>
    </Box>
  );
};
