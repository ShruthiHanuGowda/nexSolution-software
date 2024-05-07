import { useEffect, useState } from 'react';
import {
  Autocomplete,
  MenuItem,
  Select,
  styled,
  TextField,
} from '@mui/material';
import { useGetServicesEmployeeQuery } from 'apis/Service/serviceApis';

import { Body2, Box, Divider, FormControl } from '@flyksoft/design/components';
import { valueOptions } from '@flyksoft/helpers/constants';
import { TrashSvg } from '@flyksoft/icons/svg';

const ServiceEditComponent = ({ service, index, services, setServices }) => {
  const [selectedEmployee, setSelectedEmployee] = useState(service.employee);
  const [startTime, setStartTime] = useState(service.startAt);

  const { data: servicesEmployee } = useGetServicesEmployeeQuery(
    service.service,
    ''
  );
  const employeesList =
    servicesEmployee?.results?.map((item) => ({
      label: item?.name,
      id: item?.id,
      duration: item?.duration,
      price: item?.price,
    })) || [];

  const deleteService = (index) => {
    // Delete the service from the services state
    const updatedServices = services.filter((service, i) => i !== index);
    setServices(updatedServices);
  };
  useEffect(() => {
    // Check if employeesList is populated and selectedEmployee is not set
    if (employeesList.length > 0 && !selectedEmployee) {
      const selected = employeesList.find(
        (employee) => employee.id === service.employee
      );
      setSelectedEmployee(selected?.id);
    }
  }, [employeesList, selectedEmployee, service]);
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
              employeesList.find((employee) => employee.id === selectedEmployee)
                ?.label
            }
            options={employeesList}
            sx={{}}
            onChange={(event, newValue) => {
              if (newValue) {
                console.log('newValueee', newValue, newValue.label);
                setSelectedEmployee(newValue.id);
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
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: '400px',
                    },
                  },
                }}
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
export default ServiceEditComponent;

const StyledFormControl = styled(FormControl)({
  mr: 4,
  minWidth: 120,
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
