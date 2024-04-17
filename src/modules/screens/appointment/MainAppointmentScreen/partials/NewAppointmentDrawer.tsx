import { useState } from 'react';
import { useCreateAppointment } from 'apis/Appointment/AppointmentApi';
import { useGetFilteredCustomer } from 'apis/Customer/customerApi';
import { useGetSearchServiceQuery } from 'apis/Service/serviceApis';
import { useAtom } from 'jotai';

import {
  Autocomplete,
  Box,
  Button,
  Divider,
  H5,
  InputText,
} from '@flyksoft/design/components';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { customerQuerySearch } from '@flyksoft/modules/screens/customer/MainCustomerScreen/partials/TableSearchAndFilter/partials';

import { appointmentAtom } from '../MainAppointmentScreen';

type TimeBlockDrawerProps = {
  onClose: () => void;
  timeInfo: any;
};
export const NewAppointmentDrawer = (props: TimeBlockDrawerProps) => {
  const createAppointment = useCreateAppointment();
  const [serviceQuery, setServiceQuery] = useState(' ');
  const [service, setService] = useState();
  const [customer, setCustomer] = useState();
  const [note, setNote] = useState('');

  const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);

  console.log('customer', customer);
  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);

  const { data: customers } = useGetFilteredCustomer(BRANCH_ID);

  const { data: searchService } = useGetSearchServiceQuery(
    serviceQuery,
    BRANCH_ID
  );

  const customersList =
    customers?.results?.map((customer) => ({
      label: customer.name,
      id: customer.id,
    })) || [];

  const serviceList =
    searchService?.results
      ?.flatMap((item) => item.services)
      .map((service) => ({ label: service.name, id: service.id })) || [];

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
        height: 650,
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
        <H5 sx={{ p: 3 }}>New Appointment</H5>
        <Divider />

        <Box sx={{ pt: 1 }}>
          <Autocomplete
            disablePortal
            value={customersList.find((item) => item.id === customer)?.label}
            id='combo-box-demo'
            options={customersList}
            sx={{
              mt: 2,
              px: { lg: 5, xs: 4 },
              alignContent: 'center',
              '& .MuiInputBase-input': {
                fontWeight: '600 !important',
              },
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 600,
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
        </Box>
        <Box sx={{ pt: 2 }}>
          <Autocomplete
            disablePortal
            value={serviceList.find((item) => item.id === service)?.label}
            id='combo-box-demo'
            options={serviceList}
            sx={{
              mt: 2,
              px: { lg: 5, xs: 4 },
              alignContent: 'center',
              '& .MuiInputBase-input': {
                fontWeight: '600 !important',
              },
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 600,
              },
            }}
            onChange={(event, newValue) => {
              if (newValue) {
                setService(newValue.id);
                setAppointmentInfo({
                  ...appointmentInfo,
                  service: newValue,
                });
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
        </Box>
        <InputText
          sx={{
            pt: 2,
            mt: 2,
            px: { lg: 5, xs: 4 },
          }}
          size='small'
          variant='outlined'
          value={note}
          placeholder='Add an appointment'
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
