import { useEffect, useState } from 'react';
import { useGetSearchServiceQuery } from 'apis/Service/serviceApis';
import { useAtom } from 'jotai';

import {
  Autocomplete,
  Body2,
  Box,
  InputText,
} from '@flyksoft/design/components';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { AddSquare } from '@flyksoft/icons/svg';

import { appointmentAtom } from '../../MainAppointmentScreen';
import { waitlistFilterAtom } from '../WaitListDrawer';

import ServiceComponent from './AddServiceMenu/ServiceComponent';

const AddServiceMenu = () => {
  const [serviceQuery, setServiceQuery] = useState(' ');
  const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);
  const [services, setServices] = useState([]);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [employeeQuery, setEmployeeQuery] = useState(' ');

  const [waitlistFilter, setWaitlistFilter] = useAtom(waitlistFilterAtom);

  const { data: searchService } = useGetSearchServiceQuery(
    serviceQuery,
    BRANCH_ID
  );
  // const { data: servicesEmployee } = useGetServicesEmployeeQuery(serviceID);

  const serviceList =
    searchService?.results
      ?.flatMap((item) => item.services)
      .map((service) => ({ label: service.name, service: service.id })) || [];

  const addService = (service) => {
    setServices([...services, service]);
    setAppointmentInfo({
      ...appointmentInfo,
      services: [...appointmentInfo.services, service],
    });
    setServiceQuery(' ');
    setShowAutocomplete(false);
  };

  useEffect(() => {
    if (services.length > 0) {
      setWaitlistFilter({
        ...waitlistFilter,
        services: services,
      });
    }
  }, [services]);

  return (
    <Box>
      {services.map((service, index) => {
        return (
          <ServiceComponent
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
              fontWeight: '600 !important',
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
      ) : //TODO: just add one service later handle service array
      services?.length > 0 ? (
        <></>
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

export default AddServiceMenu;
