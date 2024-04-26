import { useEffect, useState } from 'react';
import {
  useGetEmployeesSearch,
  useGetSearchServiceQuery,
} from 'apis/Service/serviceApis';
import { useAtom } from 'jotai';

import {
  Autocomplete,
  Body2,
  Box,
  Divider,
  InputText,
} from '@flyksoft/design/components';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { AddSquare, TrashSvg } from '@flyksoft/icons/svg';

import { appointmentAtom } from '../../MainAppointmentScreen';
import { waitlistFilterAtom } from '../WaitListDrawer';

const AddServiceMenu = ({ service, setService }) => {
  const [serviceQuery, setServiceQuery] = useState(' ');
  const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);
  const [services, setServices] = useState([]);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [employeeQuery, setEmployeeQuery] = useState(' ');
  const [selectedEmployee, setSelectedEmployee] = useState('');

  const [waitlistFilter, setWaitlistFilter] = useAtom(waitlistFilterAtom);

  console.log('services', services, waitlistFilter);

  const { data: searchService } = useGetSearchServiceQuery(
    serviceQuery,
    BRANCH_ID
  );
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

  const deleteService = (index) => {
    // Delete the service from the services state
    const updatedServices = services.filter((service, i) => i !== index);
    setServices(updatedServices);

    // Delete the service from the appointmentInfo atom
    const updatedAppointmentInfo = {
      ...appointmentInfo,
      services: appointmentInfo.services.filter((service, i) => i !== index),
    };
    setAppointmentInfo(updatedAppointmentInfo);
  };
  const { data: searchEmployee } = useGetEmployeesSearch(
    employeeQuery,
    BRANCH_ID
  );
  const employeesList =
    searchEmployee?.results?.map((employee) => ({
      label: employee.name,
      id: employee.id,
    })) || [];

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
      {services.map((service, index) => (
        <Box key={index}>
          <Box sx={{ p: 3, display: 'flex', flexDirection: 'column' }}>
            <Box
              sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}
            >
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
                id='combo-box-demo'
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
                      (item) => item.id === service.id
                    );
                    selectedService.employee = newValue.id;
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
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Body2 sx={{ fontSize: '12px', color: '#808080' }}>for</Body2>
                <InputText
                  type='number'
                  inputProps={{ min: 0 }}
                  value={serviceQuery}
                  onChange={(e) => {
                    setServiceQuery(e.target.value);
                    const selectedService = services.find(
                      (item) => item.id === service.service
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
              </Box>
            </Box>
          </Box>
          <Divider />
        </Box>
      ))}
      {showAutocomplete ? (
        <Autocomplete
          disablePortal
          value={serviceList.find((item) => item.id === service)?.label}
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
