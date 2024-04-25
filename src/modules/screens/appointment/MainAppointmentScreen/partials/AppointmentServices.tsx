import { useState } from 'react';
import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { TimePicker } from '@mui/x-date-pickers';
import { useGetSearchServiceQuery } from 'apis/Service/serviceApis';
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

import { appointmentAtom } from '../MainAppointmentScreen';

const AppointmentServices = ({ service, setService }) => {
  const [serviceQuery, setServiceQuery] = useState(' ');
  const [appointmentInfo, setAppointmentInfo] = useAtom(appointmentAtom);
  const [services, setServices] = useState([]);
  const [showAutocomplete, setShowAutocomplete] = useState(false);

  const [time, setTime] = useState();
  const [age, setAge] = useState('');

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  console.log('services', services);

  const { data: searchService } = useGetSearchServiceQuery(
    serviceQuery,
    BRANCH_ID
  );
  const serviceList =
    searchService?.results
      ?.flatMap((item) => item.services)
      .map((service) => ({ label: service.name, id: service.id })) || [];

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
              <FormControl
                variant='standard'
                sx={{
                  m: 1,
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
                }}
              >
                <Select
                  labelId='demo-simple-select-standard-label'
                  id='demo-simple-select-standard'
                  value={age}
                  onChange={handleChange}
                  label='Age'
                >
                  <MenuItem value=''>
                    <em>None</em>
                  </MenuItem>
                  <MenuItem value={10}>Ten</MenuItem>
                  <MenuItem value={20}>Twenty</MenuItem>
                  <MenuItem value={30}>Thirty</MenuItem>
                </Select>
              </FormControl>

              {/* <Body2 sx={{ fontSize: '14px', fontWeight: '500' }}>
                Saniya-V
              </Body2> */}
            </Box>
            <Box sx={{ display: 'flex', gap: 4 }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Body2 sx={{ fontSize: '12px', color: '#808080' }}>at</Body2>
                <TimePicker
                  sx={{
                    '& .MuiInputBase-root': {
                      border: 'unset',
                    },
                    '& .MuiInputBase-root:focus-visible': {
                      border: 'unset',
                      outline: 'unset',
                    },
                    '& .MuiInputBase-root:focus-within': {
                      border: 'unset',
                    },
                    '& .MuiOutlinedInput': {
                      outline: 0,
                    },
                    '& .MuiInputBase-root:hover': {
                      border: 'unset',
                    },
                    input: {
                      padding: '0px !important',
                      width: '90px',
                    },
                    button: {
                      padding: '4px',
                    },
                  }}
                  value={time}
                  onChange={(newValue) => setTime(newValue)}
                />
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Body2 sx={{ fontSize: '12px', color: '#808080' }}>for</Body2>
                <Body2 sx={{ fontSize: '14px', fontWeight: '500' }}>
                  1 hr 30 min
                </Body2>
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

export default AppointmentServices;
