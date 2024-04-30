import { useState } from 'react';
import { useGetServicesEmployeeQuery } from 'apis/Service/serviceApis';
import { useAtom } from 'jotai';

import {
  Autocomplete,
  Body2,
  Box,
  Divider,
  InputText,
} from '@flyksoft/design/components';
import { TrashSvg } from '@flyksoft/icons/svg';

import { waitlistFilterAtom } from '../../WaitListDrawer';

const ServiceComponent = ({ service, index, services, setServices }) => {
  //   const [employeesList, setEmployeesList] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [employeeQuery, setEmployeeQuery] = useState(' ');
  const [waitlistFilter, setWaitlistFilter] = useAtom(waitlistFilterAtom);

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
  console.log('waitlistFilter', waitlistFilter);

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
              console.log('newValue', newValue);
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
          {/* <Box sx={{ display: 'flex', gap: 1 }}>
            <Body2 sx={{ fontSize: '12px', color: '#808080' }}>for</Body2>

            <InputText
              type='number'
              inputProps={{ min: 0 }}
              //   value={serviceQuery}
              onChange={(e) => {
                // setServiceQuery(e.target.value);
                const selectedService = services.find(
                  (item) => item.id === service.id
                );
                selectedService.duration = e.target.value;
                selectedService.price = 0;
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
          </Box> */}
        </Box>
      </Box>
      <Divider />
    </Box>
  );
};
export default ServiceComponent;
