import { useState } from 'react';
import { Autocomplete } from '@mui/material';
import { useGetEmployeesServiceSearch } from 'apis/Employee/EmployeeApis';
import { useAtomValue } from 'jotai';

import { Body2, Box, InputText } from '@flyksoft/design/components';
import { AddSquare } from '@flyksoft/icons/svg';

import { appintmentTimeAtom } from '../../MainAppointmentScreen';
import ServiceCheckoutComponent from '../CheckoutDrawer/ServiceCheckoutComponent';

const ServicesCheckout = ({ services, setServices }) => {
  const [serviceQuery, setServiceQuery] = useState(' ');
  const selectedAppintmentTime = useAtomValue(appintmentTimeAtom);

  const [showAutocomplete, setShowAutocomplete] = useState(false);

  const { data: searchService } = useGetEmployeesServiceSearch(
    serviceQuery,
    selectedAppintmentTime?.employee
  );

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

  return (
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
  );
};

export default ServicesCheckout;
