import { Autocomplete, styled, TextField, Typography } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import {
  useGetEmployeesSearch,
  useGetSearchServiceQuery,
} from 'apis/Service/serviceApis';
import { parseDate } from 'helpers/phone';
import { atom, useAtom } from 'jotai';
import { FunctionComponent, useState } from 'react';
import { useTranslation } from 'react-i18next';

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
import { CloseSvg } from '@flyksoft/icons/svg';

import dayjs from 'dayjs';
import { TableFilterDrawerProps } from './TableFilterDrawer.types';

interface Appointment {
  start: string | null;
  end: string | null;
}

const initialAppointmentDate: Appointment = {
  start: null,
  end: null,
};

export interface CustomerQuery {
  query: string | null | undefined;
  hadFirstAppointment: Appointment | null | undefined;
  hadAppointment: Appointment | null | undefined;
  futureAppointment: Appointment | null | undefined;
  lastAppointmentMinDaysAgo: number | null | undefined;
  hadAppointmentWith: string | null | undefined;
  service: string | undefined;
  page: number;
  itemCount: number;
}
export const initialCustomerQuery: CustomerQuery = {
  query: null,
  hadFirstAppointment: initialAppointmentDate,
  hadAppointment: initialAppointmentDate,
  futureAppointment: initialAppointmentDate,
  lastAppointmentMinDaysAgo: 0,
  hadAppointmentWith: null,
  service: undefined,
  page: 1,
  itemCount: 10,
};

export const customerQuerySearch = atom<CustomerQuery>(initialCustomerQuery);
export const TableFilterDrawer: FunctionComponent<TableFilterDrawerProps> = (
  props
) => {
  const { t } = useTranslation();
  const [customerFilter, setCustomerFilter] = useAtom(customerQuerySearch);

  type DateRangeType = {
    start: Date | undefined | null,
    end: Date | undefined | null,
  }

  const [firstAppointmentDate, setFirstAppointmentDate] = useState<DateRangeType>();
  const [appointmentDate, setAppointmentDate] = useState<DateRangeType>();
  const [futureAppointmentDate, setFutureAppointmentDate] = useState<DateRangeType>();
  const [lastAppointmentMinDaysAgo, setLastAppointmentMinDaysAgo] = useState<number>(0);
  const [hadAppointmentWith, setHadAppointmentWith] = useState('');
  const [activeLastAppointment, setActiveLastAppointment] = useState(false);
  const [activeHadAppointment, setActiveHadAppointment] = useState(false);
  const [activeHadService, setActiveHadService] = useState(false);
  const [employeeQuery, setEmployeeQuery] = useState('');
  const [serviceQuery, setServiceQuery] = useState('');
  const [service, setService] = useState<string | undefined>();
  const { data: searchEmployee, isLoading: isEmployeeLoading } = useGetEmployeesSearch(employeeQuery);
  const { data: searchService } = useGetSearchServiceQuery(serviceQuery);

  const employeesList =
    searchEmployee?.results?.map((employee) => ({
      label: employee.name,
      id: employee.id,
    })) || [];

  const serviceList =
    searchService?.results
      ?.flatMap((item) => item.services)
      .map((service) => ({ label: service.name, id: service.id })) || [];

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
        overflowX: 'hidden',
      }}
      role='presentation'
    >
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
        <Subtitle2>{t('Filter')}</Subtitle2>
      </Box>
      <Box sx={{ display: 'grid', gap: 3 }}>
        <Box sx={{ display: 'grid' }}>
          <Title>{t('Had first appointment')}</Title>

          <Box>
            <SubTitle>{t('start')}</SubTitle>
            <StyledDatePicker

              sx={{
                '& .MuiInputBase-root input': {
                  padding: '11px 14px',
                },
              }}
              value={firstAppointmentDate?.start ? dayjs(firstAppointmentDate?.start) : null}
              onChange={(date: any) => {
                setFirstAppointmentDate({
                  end: null,
                  ...firstAppointmentDate,
                  start: date,
                });
              }}
              slots={{
                textField: params => <TextField {...params} />
              }}

            />
          </Box>
          <Box>
            <SubTitle>{t('end')}</SubTitle>
            <StyledDatePicker
              value={firstAppointmentDate?.end ? dayjs(firstAppointmentDate?.end) : null}
              onChange={(date: any) => {
                // if (date && dayjs(date).isValid()) {
                //   const formattedDate = dayjs(date).format('YYYY-MM-DD');
                setFirstAppointmentDate({
                  start: null,
                  ...firstAppointmentDate,
                  end: date,
                });
                // }
              }}
              slots={{
                textField: (params) => <TextField {...params} />
              }}

            />
          </Box>
        </Box>

        <Box sx={{ display: 'grid' }}>
          <Title>{t('Had appointment')}</Title>

          <Box>
            <SubTitle>{t('start')}</SubTitle>
            <StyledDatePicker
              sx={{
                '& .MuiInputBase-root input': {
                  padding: '11px 14px',
                },
              }}
              value={appointmentDate?.start ? dayjs(appointmentDate?.start) : null}
              onChange={(date: any) => {
                setAppointmentDate({
                  end: null,
                  ...appointmentDate,
                  start: date,
                });
              }}
              slots={{ textField: (params) => <TextField {...params} /> }}
            />
          </Box>
          <Box>
            <SubTitle>{t('end')}</SubTitle>
            <StyledDatePicker
              value={appointmentDate?.end ? dayjs(appointmentDate?.end) : null}
              onChange={(date: any) => {
                setAppointmentDate({
                  start: null,
                  ...appointmentDate,
                  end: date,
                });
              }}
              slots={{ textField: (params) => <TextField {...params} /> }}
            />
          </Box>
        </Box>

        <Box sx={{ display: 'grid' }}>
          <Title>{t('Future appointment')}</Title>

          <Box>
            <SubTitle>{t('start')}</SubTitle>
            <StyledDatePicker
              sx={{
                '& .MuiInputBase-root input': {
                  padding: '11px 14px',
                },
              }}
              value={futureAppointmentDate?.start ? dayjs(futureAppointmentDate?.start) : null}
              onChange={(date: any) => {
                setFutureAppointmentDate({
                  end: null,
                  ...futureAppointmentDate,
                  start: date,
                });
              }}
              slots={{ textField: (params) => <TextField {...params} /> }}
            />
          </Box>
          <Box>
            <SubTitle>{t('end')}</SubTitle>
            <StyledDatePicker

              value={futureAppointmentDate?.end ? dayjs(futureAppointmentDate?.end) : null}
              onChange={(date: any) => {
                setFutureAppointmentDate({
                  start: null,
                  ...futureAppointmentDate,
                  end: date,
                });
              }}
              slots={{ textField: (params) => <TextField {...params} /> }}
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
            label={t('Last appointment')}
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
              <Body2>{t('More than')}</Body2>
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
                onChange={(e) => setLastAppointmentMinDaysAgo(Number(e.target.value))}
                type='number'
                inputProps={{
                  min: 0,
                }}
              />
              <Body2>{t('days ago')}</Body2>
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
                onChange={() => setActiveHadAppointment(!activeHadAppointment)}
              />
            }
            label={t('Had appointment with')}
          />
          {activeHadAppointment && (
            <Autocomplete
              disablePortal
              loading={isEmployeeLoading}
              value={
                employeesList.find(
                  (employee) => employee.id === hadAppointmentWith
                )
              }
              id='combo-box-demo'
              options={employeesList}
              sx={{
                pl: 0,
                alignContent: 'center',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              onChange={(event, newValue: any) => {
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
                  }}
                  placeholder={t('Search employee')}
                  sx={{
                    '& .MuiAutocomplete-endAdornment': {
                      display: 'none',
                    },
                  }}
                />
              )}
            />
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
                checked={activeHadService}
                onChange={() => setActiveHadService(!activeHadService)}
              />
            }
            label='Had service'
          />
          {
            activeHadService && (
              <Autocomplete
                disablePortal
                disabled={!activeHadService}
                value={serviceList.find((item) => item.id === service)?.label}
                id='combo-box-demo'
                options={serviceList}
                sx={{
                  pl: 0,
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
                    placeholder={t('Search service')}
                    sx={{
                      '& .MuiAutocomplete-endAdornment': {
                        display: 'none',
                      },
                    }}
                  />
                )}
              />
            )
          }
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}>
          <Button variant='outlined' onClick={props.onClose}>
            {t('Cancel')}
          </Button>
          <Button sx={{ px: 4 }} variant='contained' onClick={handleDone}>
            {t('Done')}
          </Button>
        </Box>
      </Box>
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
