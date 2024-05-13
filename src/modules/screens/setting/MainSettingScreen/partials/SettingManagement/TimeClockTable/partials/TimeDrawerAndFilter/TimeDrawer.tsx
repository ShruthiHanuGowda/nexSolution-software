import { FunctionComponent, useEffect, useState } from 'react';
import { InputLabel, Stack, TextField } from '@mui/material';
import { useGetEmployees } from 'apis/Employee/EmployeeApis';
import { useAtom } from 'jotai';
import { timeClockTableFiltersAtom } from 'store/jotai/timeClock';
import { TEmployee } from 'types/Employee/common';

import {
  Body2,
  Box,
  Button,
  ButtonBase,
  Drawer,
  InputText,
  MenuItem,
  Select,
  Subtitle2,
} from '@flyksoft/design';
import { Autocomplete } from '@flyksoft/design/components/importer';
import { CloseSvg } from '@flyksoft/icons/svg';

interface Props {
  open: boolean;
  onClose: () => void;
}

export const TimeDrawer: FunctionComponent<Props> = (props) => {
  const [employeeQuery, setEmployeeQuery] = useState('');
  const [employee, setEmployee] = useState<TEmployee | undefined>();
  const [timePeriod, setTimePeriod] = useState<
    | 'All time'
    | 'Today'
    | 'Yesterday'
    | 'This week'
    | 'Last week'
    | 'Custom time period'
  >('All time');
  const [date, setDate] = useState({
    startDate: '',
    endDate: '',
  });
  const [filters, setFilters] = useAtom(timeClockTableFiltersAtom);

  useEffect(() => {
    setEmployee(filters.employee);
    setTimePeriod(filters.timePeriod);
  }, [filters]);

  const handleApply = () => {
    setFilters((prev) => ({
      ...prev,
      ...date,
      timePeriod,
      employee: employee,
    }));
    props.onClose();
  };

  const { data: employees, isLoading: employeesLoading } = useGetEmployees(
    employeeQuery,
    false
  );

  const list = () => (
    <Stack
      direction='column'
      alignItems='start'
      sx={{
        height: '100%',
        width: '100%',
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
      role='presentation'
    >
      <Box
        sx={{
          display: 'flex',
          pb: { lg: 5, xs: 4 },
        }}
      >
        <ButtonBase onClick={props.onClose}>
          <CloseSvg />
        </ButtonBase>
        <Subtitle2>Filter</Subtitle2>
      </Box>
      <Stack direction='column' sx={{ gap: 1, height: '100%', width: '100%' }}>
        <Box>
          <Body2
            sx={{
              color: '#808080',
              mb: 1,
            }}
            fontSize={14}
            fontWeight={600}
          >
            Employee
          </Body2>
          <Autocomplete
            disablePortal
            id='combo-box-demo'
            loading={employeesLoading}
            options={
              employees?.results?.map((x) => ({ id: x.id, label: x.name })) ??
              []
            }
            getOptionLabel={(option) => option.label || employeeQuery}
            onChange={(event, newValue) => {
              setEmployee(
                newValue
                  ? { id: newValue.id!, name: newValue.label! }
                  : undefined
              );
            }}
            value={{ id: employee?.id, label: employee?.name }}
            sx={{
              mt: -2,
              mb: 2,
            }}
            inputValue={employeeQuery}
            onInputChange={(e, value) => setEmployeeQuery(value)}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder='Search service...'
                label='employee'
              />
            )}
          />
        </Box>
        <Select
          label='Time Period'
          value={timePeriod}
          onChange={(e) => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            setTimePeriod(e as any);
          }}
          fullWidth
        >
          {[
            'All time',
            'Today',
            'Yesterday',
            'This week',
            'Last week',
            'Custom time period',
          ].map((i) => (
            <MenuItem key={i} value={i}>
              {i}
            </MenuItem>
          ))}
        </Select>

        {timePeriod === 'Custom time period' && (
          <>
            <Box>
              <InputLabel
                sx={{
                  color: (theme) => theme.palette.text.secondary,
                  fontSize: '14px',
                  mb: 1,
                }}
              >
                Start date
              </InputLabel>
              <InputText
                placeholder='Start date'
                type='date'
                size='small'
                value={date.startDate}
                onChange={(e) =>
                  setDate({ ...date, startDate: e.target.value })
                }
              />
            </Box>
            <Box>
              <InputLabel
                sx={{
                  color: (theme) => theme.palette.text.secondary,
                  fontSize: '14px',
                  mb: 1,
                }}
              >
                End date
              </InputLabel>
              <InputText
                placeholder='End date'
                type='date'
                size='small'
                value={date.endDate}
                onChange={(e) => setDate({ ...date, endDate: e.target.value })}
              />
            </Box>
          </>
        )}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            gap: 2,
            py: 4,
            mt: 'auto',
          }}
        >
          <Button variant='outlined' onClick={props.onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleApply}
            sx={{ borderRadius: '10px !important', px: 4 }}
            variant='contained'
          >
            Apply
          </Button>
        </Box>
      </Stack>
    </Stack>
  );
  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '360px', xs: '100%' },
              overflow: 'hidden',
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
