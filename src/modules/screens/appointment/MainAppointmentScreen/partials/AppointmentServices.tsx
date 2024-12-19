import { ListSubheader, Typography } from '@mui/material';
import { useGetEmployeesServiceSearch } from 'apis/Employee/EmployeeApis';
import { addMinutes, get24HourTimeFromISOString } from 'helpers/date';
import { useAtom, useAtomValue } from 'jotai';
import { useEffect, useState } from 'react';

import {
  Autocomplete,
  Body2,
  Box,
  InputText,
  Paper,
} from '@flyksoft/design/components';
import { AddSquare } from '@flyksoft/icons/svg';

import { appintmentTimeAtom, appointmentAtom } from '../MainAppointmentScreen';

import { Dayjs } from 'dayjs';
import ServiceComponent from './WaitListDrawer/AddServiceMenu/ServiceComponent';
type ServiceType = {
  category: string;
  label: string;
  service: string;
  price: number;
  duration: number;
  employee: any;
  startAt: string;
}

const AppointmentServices = ({ startTime, onChange }: { startTime: Dayjs, onChange?: (services: ServiceType[]) => void }) => {
  const [serviceQuery, setServiceQuery] = useState(' ');
  const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);

  const [services, setServices] = useState<ServiceType[]>([]);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const selectedAppintmentTime = useAtomValue(appintmentTimeAtom);

  const { data: searchService } = useGetEmployeesServiceSearch(
    serviceQuery,
    selectedAppintmentTime?.employee
  );

  console.log("appointmentInfo", appointmentInfo)

  const serviceList =
    searchService?.results?.flatMap((item) =>
      item.services.map((service) => ({
        category: item.name,
        label: service.name,
        service: service.id,
        price: service.price,
        currencyType: service.currencyType ?? 'AED',
        duration: service.duration,
        employee: selectedAppintmentTime?.employee,
        startAt: get24HourTimeFromISOString(startTime),
      }))
    ) || [];

  useEffect(() => {
    // Calculate the new startAt for each service
    let newServices: ServiceType[] = [];
    let previousEnd = get24HourTimeFromISOString(startTime);

    newServices = services.map((service) => {
      const startAt = previousEnd;
      previousEnd = addMinutes(previousEnd, service.duration);
      return { ...service, startAt };
    });

    // Update the services state
    setServices(newServices);

    // Update the appointment info
    setAppointmentInfo((prev) => ({
      ...prev,
      services: newServices,
    }));
  }, [startTime]);

  const addService = (service) => {
    // Calculate the startAt for the new service
    const lastService = services[services.length - 1];
    const startAt = lastService
      ? addMinutes(lastService.startAt, lastService.duration)
      : get24HourTimeFromISOString(startTime);
    // Add the new service with the calculated startAt
    const newService = { ...service, startAt };
    setServices([...services, newService]);

    // Update the appointment info
    setAppointmentInfo((prev) => ({
      ...prev,
      services: [...(prev?.services ?? []), newService],
    }));



    setServiceQuery(' ');
    setShowAutocomplete(false);
  };

  useEffect(() => {
    if (services.length > 0) {
      setAppointmentInfo({
        ...appointmentInfo,
        services: services,
      });

      onChange?.(services);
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
      {showAutocomplete || services.length === 0 ? (
        <Autocomplete
          PaperComponent={({ children }) => (
            <Paper
              sx={{ backgroundColor: '#F7F7F9', border: '1px solid #E0E0E0' }}
            >
              {children}
            </Paper>
          )}
          disablePortal
          id='combo-box-demo'
          options={serviceList.sort(
            (a, b) => -b.category.localeCompare(a.category)
          )}
          groupBy={(option) => option.category}
          getOptionLabel={(option) => option.label}
          renderOption={(props, option) => (
            <li {...props}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  width: '100%',
                }}
              >
                <Typography sx={{ fontSize: '14px', fontWeight: '600' }}>
                  {option.label}
                </Typography>
                <Typography sx={{ fontSize: '12px', fontWeight: '600' }}>
                  {option.currencyType}{option.price}
                </Typography>
              </Box>
            </li>
          )}
          renderGroup={(params) => (
            <li
              key={params.key}
              style={{
                backgroundColor: '#F7F7F9',
              }}
            >
              <ul
                style={{
                  padding: 0,
                  paddingLeft: '16px',
                  backgroundColor: '#F7F7F9',
                }}
              >
                <Box>
                  <ListSubheader
                    sx={{ padding: 0, backgroundColor: '#F7F7F9' }}
                  >
                    {params.group}
                  </ListSubheader>
                </Box>
                {params.children}
              </ul>
            </li>
          )}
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
        services.length > 0 && (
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
        )
      )}
    </Box>
  );
};

export default AppointmentServices;
