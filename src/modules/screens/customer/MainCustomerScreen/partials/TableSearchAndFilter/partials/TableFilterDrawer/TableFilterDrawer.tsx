import { FunctionComponent, useEffect, useState } from 'react';
import { Autocomplete, styled, TextField, Typography } from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import {
  useGetEmployeesSearch,
  useGetSearchServiceQuery,
} from 'apis/Service/serviceApis';
import { parseDate } from 'helpers/phone';
import { atom, useAtom } from 'jotai';

import {
  Body2,
  Box,
  Button,
  ButtonBase,
  Drawer,
  FormControlLabel,
  InputText,
  Subtitle2,
  Switch,
} from '@flyksoft/design';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { CloseSvg } from '@flyksoft/icons/svg';

import { TableFilterDrawerProps } from './TableFilterDrawer.types';

interface Appointment {
  start: string | null;
  end: string | null;
}

const initialAppointmentDate: Appointment = {
  start: null,
  end: null,
};

interface CustomerQuery {
  query: string | null;
  hadFirstAppointment: Appointment | null;
  hadAppointment: Appointment | null;
  futureAppointment: Appointment | null;
  lastAppointmentMinDaysAgo: number | null;
  hadAppointmentWith: string | null;
  service: string | null;
  page: number;
  itemCount: number;
}
const initialCustomerQuery: CustomerQuery = {
  query: null,
  hadFirstAppointment: initialAppointmentDate,
  hadAppointment: initialAppointmentDate,
  futureAppointment: initialAppointmentDate,
  lastAppointmentMinDaysAgo: 0,
  hadAppointmentWith: null,
  service: null,
  page: 1,
  itemCount: 100,
};

export const customerQuerySearch = atom<CustomerQuery>(initialCustomerQuery);
export const TableFilterDrawer: FunctionComponent<TableFilterDrawerProps> = (
  props
) => {
  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);

  const [firstAppointmentDate, setFirstAppointmentDate] = useState();
  const [appointmentDate, setAppointmentDate] = useState();
  const [futureAppointmentDate, setFutureAppointmentDate] = useState();
  const [lastAppointmentMinDaysAgo, setLastAppointmentMinDaysAgo] = useState(0);
  const [hadAppointmentWith, setHadAppointmentWith] = useState('');
  const [activeLastAppointment, setActiveLastAppointment] = useState(false);
  const [activeHadAppointment, setActiveHadAppointment] = useState(false);
  const [activeHadService, setActiveHadService] = useState(false);
  const [employeeQuery, setEmployeeQuery] = useState('');
  const [serviceQuery, setServiceQuery] = useState('');
  const [service, setService] = useState();
  const { data: searchEmployee } = useGetEmployeesSearch(
    employeeQuery,
    BRANCH_ID
  );
  const { data: searchService } = useGetSearchServiceQuery(
    serviceQuery,
    BRANCH_ID
  );
  console.log('customerFilter', customerFilter);
  console.log(
    'firstAppointmentDate',
    parseDate(firstAppointmentDate),
    parseDate(appointmentDate),
    parseDate(futureAppointmentDate)
  );

  const employeesList =
    searchEmployee?.results?.map((employee) => ({
      label: employee.name,
      id: employee.id,
    })) || [];

  const serviceList =
    searchService?.results
      ?.flatMap((item) => item.services)
      .map((service) => ({ label: service.name, id: service.id })) || [];

  useEffect(() => {
    console.log('cccccccccccc', customerFilter);
  }, [customerFilter]);

  const handleDone = () => {
    setCustomerFilter({
      ...customerFilter,
      hadFirstAppointment: parseDate(firstAppointmentDate),
      hadAppointment: parseDate(appointmentDate),
      futureAppointment: parseDate(futureAppointmentDate),
      lastAppointmentMinDaysAgo: lastAppointmentMinDaysAgo,
      hadAppointmentWith: hadAppointmentWith,
      service: service,
    });
    props.onClose();
  };
  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
      }}
      role='presentation'
    >
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Box
          sx={{
            display: 'flex',
            gap: 3,
            pb: { lg: 5, xs: 4 },
          }}
        >
          <ButtonBase onClick={props.onClose}>
            <CloseSvg />
          </ButtonBase>
          <Subtitle2>Filter</Subtitle2>
        </Box>
        <Box sx={{ display: 'grid', gap: 3 }}>
          <Box sx={{ display: 'grid' }}>
            <Title>Had first appointment</Title>

            <Box>
              <SubTitle>start</SubTitle>
              <StyledDatePicker
                sx={{
                  '& .MuiInputBase-root input': {
                    padding: '11px 14px',
                  },
                }}
                value={firstAppointmentDate?.start}
                onChange={(date) => {
                  setFirstAppointmentDate({
                    ...firstAppointmentDate,
                    start: date,
                  });
                }}
                renderInput={(params) => <TextField {...params} />}
              />
            </Box>
            <Box>
              <SubTitle>end</SubTitle>
              <StyledDatePicker
                value={firstAppointmentDate?.end}
                onChange={(date) => {
                  // if (date && dayjs(date).isValid()) {
                  //   const formattedDate = dayjs(date).format('YYYY-MM-DD');
                  setFirstAppointmentDate({
                    ...firstAppointmentDate,
                    end: date,
                  });
                  // }
                }}
                renderInput={(params) => <TextField {...params} />}
              />
            </Box>
          </Box>

          <Box sx={{ display: 'grid' }}>
            <Title>Had appointment</Title>

            <Box>
              <SubTitle>start</SubTitle>
              <StyledDatePicker
                sx={{
                  '& .MuiInputBase-root input': {
                    padding: '11px 14px',
                  },
                }}
                value={appointmentDate?.start}
                onChange={(date) => {
                  setAppointmentDate({
                    ...appointmentDate,
                    start: date,
                  });
                }}
                renderInput={(params) => <TextField {...params} />}
              />
            </Box>
            <Box>
              <SubTitle>end</SubTitle>
              <StyledDatePicker
                value={appointmentDate?.end}
                onChange={(date) => {
                  setAppointmentDate({
                    ...appointmentDate,
                    end: date,
                  });
                }}
                renderInput={(params) => <TextField {...params} />}
              />
            </Box>
          </Box>

          <Box sx={{ display: 'grid' }}>
            <Title>Future appointment</Title>

            <Box>
              <SubTitle>start</SubTitle>
              <StyledDatePicker
                sx={{
                  '& .MuiInputBase-root input': {
                    padding: '11px 14px',
                  },
                }}
                value={futureAppointmentDate?.start}
                onChange={(date) => {
                  setFutureAppointmentDate({
                    ...futureAppointmentDate,
                    start: date,
                  });
                }}
                renderInput={(params) => <TextField {...params} />}
              />
            </Box>
            <Box>
              <SubTitle>end</SubTitle>
              <StyledDatePicker
                value={futureAppointmentDate?.end}
                onChange={(date) => {
                  setFutureAppointmentDate({
                    ...futureAppointmentDate,
                    end: date,
                  });
                }}
                renderInput={(params) => <TextField {...params} />}
              />
            </Box>
          </Box>

          <Box>
            <FormControlLabel
              sx={{
                alignContent: 'center',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              control={
                <Switch
                  size='medium'
                  checked={activeLastAppointment}
                  onChange={() =>
                    setActiveLastAppointment(!activeLastAppointment)
                  }
                />
              }
              label='Last appointment'
            />
            {activeLastAppointment && (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  fontWeight: 600,
                  pl: { lg: 6, xs: 4 },
                  color: (theme) => theme.palette.grey[400],
                  gap: 1,
                }}
              >
                <Body2>More than</Body2>
                <InputText
                  sx={{
                    width: '40px',
                    alignSelf: 'flex-start',
                    pl: '0 !important',
                    '& input': {
                      p: '0 !important',
                    },
                  }}
                  size='small'
                  variant='outlined'
                  value={lastAppointmentMinDaysAgo}
                  onChange={(e) => setLastAppointmentMinDaysAgo(e.target.value)}
                  type='number'
                />
                <Body2>days ago</Body2>
              </Box>
            )}
          </Box>
          <Box>
            <FormControlLabel
              sx={{
                alignContent: 'center',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              control={
                <Switch
                  size='medium'
                  checked={activeHadAppointment}
                  onChange={() =>
                    setActiveHadAppointment(!activeHadAppointment)
                  }
                />
              }
              label='Had appointment with '
            />
            <Autocomplete
              disablePortal
              disabled={!activeHadAppointment}
              value={
                employeesList.find(
                  (employee) => employee.id === hadAppointmentWith
                )?.label
              }
              id='combo-box-demo'
              options={employeesList}
              sx={{
                pl: { lg: 5, xs: 4 },
                alignContent: 'center',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              onChange={(event, newValue) => {
                if (newValue) {
                  // Set the id of the selected employee to hadAppointmentWith state
                  setHadAppointmentWith(newValue.id);
                }
              }}
              renderInput={(params) => (
                <InputText
                  {...params}
                  value={employeeQuery}
                  onChange={(e) => {
                    setEmployeeQuery(e.target.value);
                    setHadAppointmentWith(e.target.value);
                  }}
                  placeholder='Search employee...'
                  sx={{
                    '& .MuiAutocomplete-endAdornment': {
                      display: 'none',
                    },
                  }}
                />
              )}
            />
          </Box>
          <Box>
            <FormControlLabel
              sx={{
                alignContent: 'center',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              control={
                <Switch
                  size='medium'
                  checked={activeHadService}
                  onChange={() => setActiveHadService(!activeHadService)}
                />
              }
              label='Had service'
            />
            <Autocomplete
              disablePortal
              disabled={!activeHadService}
              value={serviceList.find((item) => item.id === service)?.label}
              id='combo-box-demo'
              options={serviceList}
              sx={{
                pl: { lg: 5, xs: 4 },
                alignContent: 'center',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              onChange={(event, newValue) => {
                if (newValue) {
                  // Set the id of the selected employee to hadAppointmentWith state
                  setService(newValue.id);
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
          </Box>
          <Box
            sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}
          >
            <Button variant='outlined' onClick={props.onClose}>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              onClick={handleDone}
            >
              Done
            </Button>
          </Box>
        </Box>
      </LocalizationProvider>
    </Box>
  );
  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '360px', xs: '100%' },
            },
          }}
          anchor='right'
          open={props.open}
          onClose={props.onClose}
        >
          {list()}
        </Drawer>
      </div>
    </>
  );
};

const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root input': {
    padding: '11px 14px',
  },
});
const SubTitle = styled(Typography)({
  color: '#808080',
  fontSize: '12px',
  fontWeight: '500',
});
const Title = styled(Typography)({
  color: '#808080',
  fontSize: '16px',
  fontWeight: '500',
});
