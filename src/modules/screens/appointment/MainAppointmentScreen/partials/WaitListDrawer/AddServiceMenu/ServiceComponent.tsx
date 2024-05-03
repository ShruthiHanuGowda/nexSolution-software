import { useState } from 'react';
import { TimePicker } from '@mui/x-date-pickers';
import { useGetServicesEmployeeQuery } from 'apis/Service/serviceApis';
import dayjs, { Dayjs } from 'dayjs';

import {
  Autocomplete,
  Body2,
  Box,
  Divider,
  InputText,
} from '@flyksoft/design/components';
import { TrashSvg } from '@flyksoft/icons/svg';

const ServiceComponent = ({ service, index, services, setServices }) => {
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [employeeQuery, setEmployeeQuery] = useState(' ');
  const [startTime, setStartTime] = useState<Dayjs | null>(
    dayjs('2022-04-17T15:30')
  );
  console.log('start day', startTime, dayjs(startTime));
  const [duration, setDuration] = useState(15);

  const { data: servicesEmployee } = useGetServicesEmployeeQuery(
    service.service
  );
  console.log('service', service);
  const employeesList =
    servicesEmployee?.results?.map((item) => ({
      label: item?.employee.name,
      id: item?.employee.id,
      duration: item?.duration,
      price: item?.price,
    })) || [];

  const deleteService = (index) => {
    // Delete the service from the services state
    const updatedServices = services.filter((service, i) => i !== index);
    setServices(updatedServices);

    // Delete the service from the appointmentInfo atom
    // const updatedAppointmentInfo = {
    //   ...appointmentInfo,
    //   services: appointmentInfo.services.filter((service, i) => i !== index),
    // };
    // setAppointmentInfo(updatedAppointmentInfo);
  };
  return (
    <Box key={index}>
      <Box sx={{ p: 3, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
          <Body2 sx={{ fontSize: '14px', fontWeight: '600' }}>
            {service.label}
          </Body2>
          <TrashSvg fill='#808080' onClick={() => deleteService(index)} />
        </Box>
        <Box sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center' }}>
          <Body2 sx={{ fontSize: '12px', color: '#808080' }}>with</Body2>
          <Autocomplete
            disablePortal
            id='employee'
            value={
              employeesList.find(
                (employee) => employee.id === selectedEmployee?.id
              )?.label
            }
            options={employeesList}
            sx={{
              pl: { lg: 5, xs: 4 },
              alignContent: 'center',
              '&.MuiAutocomplete-root': {
                paddingLeft: 0,
              },
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 600,
              },

              '& .MuiInputBase-root': {
                border: 0,
                borderBottom: '1px #949494 solid',
                borderRadius: 0,
                height: 'unset',
                padding: '5px',
              },
              '& .MuiInputBase-root:hover': {
                border: 0,
                borderBottom: '1px black solid',
              },
              '& .MuiInputBase-input': {
                textAlign: 'center',
                padding: '0px !important',
                border: 'unset',
              },
              '& .MuiInputBase-root:focus-within': {
                border: 0,
                borderBottom: '1px black solid',
              },
              '& .MuiAutocomplete-input': {
                fontSize: '14px',
                fontWeight: 500,
                height: 'unset',
              },
            }}
            onChange={(event, newValue) => {
              if (newValue) {
                setSelectedEmployee(newValue);
                const selectedService = services.find(
                  (item) => item.service === service.service
                );
                selectedService.employee = newValue.id;
                selectedService.price = newValue.price;
                // selectedService.duration = newValue.duration;
              }
            }}
            renderInput={(params) => (
              <InputText
                {...params}
                value={employeeQuery}
                onChange={(e) => {
                  setEmployeeQuery(e.target.value);
                }}
                placeholder='Search employee ...'
                sx={{
                  '& .MuiAutocomplete-endAdornment': {
                    display: 'none',
                  },
                }}
              />
            )}
          />
        </Box>
        <Box sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center' }}>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Body2 sx={{ fontSize: '12px', color: '#808080' }}>at</Body2>

            <TimePicker
              value={startTime}
              onChange={(newValue) => {
                setStartTime(newValue);
                const selectedService = services.find(
                  (item) => item.service === service.service
                );

                selectedService.startAt = newValue?.format('YYYY-MM-DD HH:mm');
              }}
              sx={{
                '& .MuiInputBase-root': {
                  border: 0,
                  borderBottom: '1px #949494 solid',
                  borderRadius: 0,
                },
                '& .MuiInputBase-root:hover': {
                  border: 0,
                  borderBottom: '1px black solid',
                },
                '& .MuiInputBase-input': {
                  textAlign: 'center',
                  padding: '0px !important',
                  border: 'unset',
                  fontSize: '14px',
                  fontWeight: 500,
                },
                '& .MuiInputBase-root:focus-within': {
                  border: 0,
                  borderBottom: '1px black solid',
                },
                '& .MuiButtonBase-root': {
                  border: 'unset',
                  boxShadow: 'unset',
                  mb: '2px',
                },
                '& .MuiSvgIcon-root': {
                  width: '20px',
                },
                '& .MuiButtonBase-root:hover': {
                  backgroundColor: 'unset',
                },
              }}
            />
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Body2 sx={{ fontSize: '12px', color: '#808080' }}>for</Body2>

            <InputText
              type='number'
              inputProps={{ min: 0 }}
              value={duration}
              onChange={(e) => {
                setDuration(e.target.value);
                const selectedService = services.find(
                  (item) => item.service === service.service
                );

                selectedService.duration = e.target.value;
              }}
              placeholder='Duration'
              sx={{
                '& .MuiInputBase-root': {
                  border: 0,
                  borderBottom: '1px #949494 solid',
                  borderRadius: 0,
                },
                '& .MuiInputBase-root:hover': {
                  border: 0,
                  borderBottom: '1px black solid',
                },
                '& .MuiInputBase-input': {
                  textAlign: 'center',
                  padding: '0px !important',
                  border: 'unset',
                  fontSize: '14px',
                  fontWeight: 500,
                },
                '& .MuiInputBase-root:focus-within': {
                  border: 0,
                  borderBottom: '1px black solid',
                },
              }}
            />
          </Box>
        </Box>
      </Box>
      <Divider />
    </Box>
  );
};
export default ServiceComponent;
