import { useState } from 'react';
import {
  Autocomplete,
  Grid,
  MenuItem,
  Select,
  Slider,
  styled,
  TextField,
  Typography,
} from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { useGetEmployeesSearch } from 'apis/Service/serviceApis';
import { parseDate } from 'helpers/phone';
import { atom, useAtom, useAtomValue } from 'jotai';

import {
  Box,
  Button,
  ButtonBase,
  Drawer,
  InputText,
  Subtitle2,
} from '@flyksoft/design';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { CloseSvg } from '@flyksoft/icons/svg';
import {
  customerAppointmentHistoryFilter,
  customerProductHistoryFilter,
  initialCustomerAppointmentHistoryFilter,
  initialCustomerProductHistoryFilter,
} from '@flyksoft/modules/screens/customer/types';

import { selectedHistoryTabAtom } from '..';

export const customerAppointmentHistoryFilter =
  atom<customerAppointmentHistoryFilter>(
    initialCustomerAppointmentHistoryFilter
  );
export const customerProductHistoryFilter = atom<customerProductHistoryFilter>(
  initialCustomerProductHistoryFilter
);

const HistoryFilterDrawer = (props) => {
  const [filteredAppointmentHistory, setFilteredAppointmentHistory] = useAtom(
    customerAppointmentHistoryFilter
  );
  const [filteredProductHistory, setFilteredProductHistory] = useAtom(
    customerProductHistoryFilter
  );
  const setSelectedHistoryTab = useAtomValue(selectedHistoryTabAtom);

  const [periodDate, setPeriodDate] = useState();
  const [employee, setEmployee] = useState('');
  const [status, setStatus] = useState('active');
  const [employeeQuery, setEmployeeQuery] = useState('');
  const [price, setPrice] = useState<number[]>([0, 0]);
  const handleChange = (event: Event, newValue: number | number[]) => {
    setPrice(newValue as number[]);
  };
  const { data: searchEmployee } = useGetEmployeesSearch(
    employeeQuery,
    BRANCH_ID
  );
  const isAppointment = setSelectedHistoryTab === 'appointment';
  const employeesList =
    searchEmployee?.results?.map((employee) => ({
      label: employee.name,
      id: employee.id,
    })) || [];

  const handleDone = () => {
    if (isAppointment) {
      setFilteredAppointmentHistory({
        ...filteredAppointmentHistory,
        employee: employee,
        status: status,
        date: parseDate(periodDate),
        price: {
          start: price[0],
          end: price[1],
        },
      });
    } else {
      setFilteredProductHistory({
        ...filteredProductHistory,
        date: parseDate(periodDate),
        price: {
          start: price[0],
          end: price[1],
        },
      });
    }
    props.onClose();
  };
  const marks = [
    {
      value: 0,
      label: 'AED 00',
    },
    {
      value: 1000,
      label: 'AED 1000',
    },
  ];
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
          {isAppointment && (
            <>
              <Box>
                <Title sx={{ mb: 1 }}>Employee</Title>
                <Autocomplete
                  disablePortal
                  value={
                    employeesList.find((employee) => employee.id === employee)
                      ?.label
                  }
                  id='combo-box-demo'
                  options={employeesList}
                  sx={{
                    alignContent: 'center',
                    '& .MuiTypography-root': {
                      fontSize: '14px',
                      fontWeight: 600,
                    },
                  }}
                  onChange={(event, newValue) => {
                    if (newValue) {
                      // Set the id of the selected employee to hadAppointmentWith state
                      setEmployee(newValue.id);
                    }
                  }}
                  renderInput={(params) => (
                    <InputText
                      {...params}
                      value={employeeQuery}
                      onChange={(e) => {
                        setEmployeeQuery(e.target.value);
                        setEmployee(e.target.value);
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
              <Grid item mb={2}>
                <Title sx={{ mb: 1 }}>Status</Title>
                <Select
                  value={status}
                  onChange={(e) => {
                    setStatus(e.target.value);
                  }}
                  defaultValue='select category'
                  fullWidth
                >
                  {[
                    { value: 'active', lable: 'active' },
                    { value: 'cancel', lable: 'cancel' },
                    { value: 'completed', lable: 'completed' },
                    { value: 'inProcess', lable: 'inProcess' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Grid>
            </>
          )}
          <Box sx={{ display: 'grid' }}>
            <Title>Period date</Title>

            <Box>
              <SubTitle>start</SubTitle>
              <StyledDatePicker
                sx={{
                  '& .MuiInputBase-root input': {
                    padding: '11px 14px',
                  },
                }}
                value={periodDate?.start}
                onChange={(date) => {
                  setPeriodDate({
                    ...periodDate,
                    start: date,
                  });
                }}
                renderInput={(params) => <TextField {...params} />}
              />
            </Box>
            <Box>
              <SubTitle>end</SubTitle>
              <StyledDatePicker
                value={periodDate?.end}
                onChange={(date) => {
                  setPeriodDate({
                    ...periodDate,
                    end: date,
                  });
                  // }
                }}
                renderInput={(params) => <TextField {...params} />}
              />
            </Box>
          </Box>
          <Box sx={{ width: 300 }}>
            <Title sx={{ mb: 1 }}>Price</Title>
            <Slider
              sx={{
                '& .MuiSlider-markLabel': {
                  fontSize: '10px',
                },
              }}
              //   getAriaLabel={() => 'Price range'}
              value={price}
              onChange={handleChange}
              valueLabelDisplay='auto'
              //   getAriaValueText={valuetext}
              marks={marks}
              max={1000}
              min={0}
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
export default HistoryFilterDrawer;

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
