import {
  Autocomplete,
  CircularProgress,
  styled,
  TextField,
} from '@mui/material';
import { TimePicker } from '@mui/x-date-pickers';
import { useGetServicesEmployeeQuery } from 'apis/Service/serviceApis';
import {
  convertTimeToTimePicker,
  get24HourTimeFromISOString,
} from 'helpers/date';
import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect, useState } from 'react';

import { Body2, Box, Divider } from '@flyksoft/design/components';
import { TrashSvg } from '@flyksoft/icons/svg';

import { appintmentTimeAtom, conflictTimeModalAtom } from '../../../MainAppointmentScreen';


export function checkTimeConflict(
  startTime1: string,
  startTime2: string,
  duration1: number,
  duration2: number
): boolean {
  const start1 = new Date(`1970-01-01T${startTime1}`);
  const end1 = new Date(start1.getTime() + duration1 * 60000);
  const start2 = new Date(`1970-01-01T${startTime2}`);
  const end2 = new Date(start2.getTime() + duration2 * 60000);

  return (start1 < end2 && start2 < end1);
}
const ServiceComponent = ({ service, index, services, setServices, type = "service" }) => {
  const selectedAppintmentTime = useAtomValue(appintmentTimeAtom);

  const [selectedEmployee, setSelectedEmployee] = useState(
    selectedAppintmentTime?.employee
  );
  const setConflictTimeModal = useSetAtom(conflictTimeModalAtom);

  const initialTime = convertTimeToTimePicker(service?.startAt);
  const [startTime, setStartTime] = useState(initialTime);

  const { data: servicesEmployee, isLoading } = useGetServicesEmployeeQuery(
    service.service,
    ''
  );
  useEffect(() => {
    const initialTime = convertTimeToTimePicker(service?.startAt);
    setStartTime(initialTime);
  }, [service]);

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

  const checkConflicts = (newStartTime: string, currentIndex: number) => {
    const conflicts = services.some((s, i) => {
      if (i === currentIndex) return false;
      return checkTimeConflict(
        newStartTime,
        s.startAt,
        service.duration,
        s.duration
      );
    });

    if (conflicts) {
      setConflictTimeModal(true);
    } else {
      setConflictTimeModal(false);
    }
  };

  return (
    <Box key={index}>
      <Box sx={{ py: 2, px: 3, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Body2 sx={{ fontSize: '14px', fontWeight: '600' }}>
            {type === 'service' ? service.label : service.name}
          </Body2>
          <TrashSvg
            fill='#808080'
            onClick={() => deleteService(index)}
            sx={{
              width: '20px',
              height: '20px',
            }}
          />
        </Box>
        <Box sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center' }}>
          <Body2 sx={{ fontSize: '12px', color: '#808080' }}>with</Body2>
          {isLoading ? (
            <CircularProgress
              sx={{
                width: '40px !important',
                height: '40px !important',
              }}
            />
          ) : (
            <StyledAutocomplete
              disablePortal
              id='employee'
              value={
                employeesList.find(
                  (employee) => employee.id === selectedEmployee
                )?.label
              }
              options={employeesList}
              sx={{}}
              onChange={(event, newValue: any) => {
                if (newValue) {
                  setSelectedEmployee(newValue.id);
                  const selectedService = services.find(
                    (item, i) => i === index
                  );
                  selectedService.employee = newValue.id;
                  setServices(services.map((s, i) => {
                    if (i == index) {
                      s.employee = newValue.id;
                    }
                    return s;
                  }));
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
          )}
        </Box>
        <Box sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'center' }}>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Body2 sx={{ fontSize: '12px', color: '#808080', mr: 1 }}>at</Body2>
            <TimePicker
              sx={{
                width: '125px',
                '& .MuiInputBase-input': {
                  padding: '0px !important',
                  fontSize: '14px',
                  fontWeight: '500',
                },
                '& .MuiButtonBase-root': {
                  border: 'none !important',
                  boxShadow: 'unset',
                },
                '& .MuiSvgIcon-root': {
                  width: '20px',
                  height: '20px',
                },
                '& .MuiInputBase-root': {
                  border: 'none !important',
                },
              }}
              value={startTime}
              onChange={(newValue: any) => {
                const newStartTime = get24HourTimeFromISOString(newValue);
                setStartTime(newValue);
                checkConflicts(newStartTime, index);

                setServices(services.map((s, i) => {
                  if (i === index) {
                    s.startAt = newStartTime;
                  }
                  return s;
                }));
              }}
            />
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Body2 sx={{ fontSize: '12px', color: '#808080' }}>for</Body2>
            <input type="number"
              style={{ fontSize: '15px', fontWeight: '500', border: 'none', borderBottom: '1px solid #808080', outline: "none", width: '80px' }}
              value={service?.duration}
              onChange={(e) => {
                setServices(services.map((s, i) => {
                  if (i == index) {
                    s.duration = Number(e.target.value);
                  }
                  return s;
                }));
              }}
            />

            {/* </InputText> */}
          </Box>
        </Box>
      </Box>
      <Divider />
    </Box>
  );
};
export default ServiceComponent;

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
