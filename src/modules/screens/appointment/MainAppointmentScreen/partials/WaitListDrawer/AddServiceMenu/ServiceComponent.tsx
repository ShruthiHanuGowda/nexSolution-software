import { useState } from 'react';
import {
  Autocomplete,
  MenuItem,
  Select,
  styled,
  TextField,
} from '@mui/material';
import { useGetServicesEmployeeQuery } from 'apis/Service/serviceApis';
import dayjs, { Dayjs } from 'dayjs';

import { Body2, Box, Divider, FormControl } from '@flyksoft/design/components';
import { TrashSvg } from '@flyksoft/icons/svg';

const ServiceComponent = ({ service, index, services, setServices }) => {
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [startTime, setStartTime] = useState<Dayjs | null>(
    dayjs('2022-04-17T15:30')
  );
  console.log('start day', startTime, dayjs(startTime));

  const { data: servicesEmployee } = useGetServicesEmployeeQuery(
    service.service
  );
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
  const valueOptions = [
    '00:00',
    '01:00',
    '02:00',
    '03:00',
    '04:00',
    '05:00',
    '06:00',
    '07:00',
    '08:00',
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
    '18:00',
    '19:00',
    '20:00',
    '21:00',
    '22:00',
    '23:00',
  ];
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
          <StyledAutocomplete
            disablePortal
            id='employee'
            value={
              employeesList.find(
                (employee) => employee.id === selectedEmployee?.id
              )?.label
            }
            options={employeesList}
            sx={{}}
            onChange={(event, newValue) => {
              if (newValue) {
                setSelectedEmployee(newValue);
                const selectedService = services.find(
                  (item) => item.service === service.service
                );
                selectedService.employee = newValue.id;
                selectedService.price = newValue.price;
                selectedService.duration = newValue.duration;
              }
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder='Employee'
                variant='standard'
              />
            )}
          />
        </Box>
        <Box sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center' }}>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Body2 sx={{ fontSize: '12px', color: '#808080', mr: 1 }}>at</Body2>
            <StyledFormControl variant='standard'>
              <Select
                value={startTime}
                placeholder='Select time'
                onChange={(e) => {
                  setStartTime(e.target.value);
                  const selectedService = services.find(
                    (item) => item.service === service.service
                  );

                  selectedService.startAt = e.target.value;
                }}
              >
                {valueOptions.map((option, i) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </Select>
            </StyledFormControl>
            {/* <TimePicker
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
            /> */}
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Body2 sx={{ fontSize: '12px', color: '#808080' }}>for</Body2>
            <Body2>{service?.duration}</Body2>

            {/* <InputText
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
            /> */}
          </Box>
        </Box>
      </Box>
      <Divider />
    </Box>
  );
};
export default ServiceComponent;

const StyledFormControl = styled(FormControl)({
  mr: 4,
  minWidth: 120,
  // '& .MuiTextField-root': {
  //   backgroundColor: 'unset',
  // },
  '& .MuiInputBase-root': {
    border: 'unset',
  },
  '& .MuiInputBase-root:hover': {
    border: 'unset',
  },
  '& .MuiSelect-root:hover': {
    border: 'unset',
  },
  '& .MuiInput-input:focus': {
    backgroundColor: 'unset',
  },
  '& .MuiInput-underline:before': {
    borderBottom: 'unset',
  },
  '& .MuiInput-underline:hover:before': {
    borderBottom: 'unset',
  },
});

const StyledAutocomplete = styled(Autocomplete)({
  pl: { lg: 5, xs: 4 },
  alignContent: 'center',
  '&.MuiAutocomplete-root': {
    width: 'max-content',
    minWidth: '210px',
    paddingLeft: 0,
  },
  '& .MuiTypography-root': {
    fontSize: '14px',
    fontWeight: 600,
  },

  '& .MuiInputBase-root': {
    border: 'unset !important',
    borderRadius: 0,
    height: 'unset',
    padding: '5px',
  },
  '& .MuiInputBase-root:hover': {
    border: 0,
  },
  '& .MuiInputBase-input': {
    textAlign: 'center',
    padding: '0px !important',
    border: 'unset',
  },
  '& .MuiInputBase-root:focus-within': {
    border: 0,
  },
  '& .MuiInput-root::before': {
    borderBottom: 'unset',
  },
  '& .MuiInput-root:hover::before': {
    borderBottom: 'unset',
  },
  '& .MuiAutocomplete-input': {
    fontSize: '14px',
    fontWeight: 500,
    height: 'unset',
  },
  '.MuiAutocomplete-popupIndicator': {
    border: 'unset !important',
    boxShadow: 'unset !important',
  },
  '& .MuiAutocomplete-clearIndicator': {
    display: 'none',
  },
});
