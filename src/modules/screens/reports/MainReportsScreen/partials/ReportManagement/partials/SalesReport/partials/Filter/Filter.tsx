import { FunctionComponent, useEffect, useRef, useState } from 'react';
import { SelectChangeEvent } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import { useTheme } from '@mui/system';
import { useGetEmployees } from 'apis/Employee/EmployeeApis';

import { Body2, Box, Button, Grid, IconButton } from '@flyksoft/design';
import { Select } from '@flyksoft/design/components';
import { FilterSvg } from '@flyksoft/icons/svg';

import { DateMenu } from './DateMenu';
interface Props {
  showDrawer: () => void;
}
const EMPLOYEES = [
  'Saniya-V',
  'Maria-Ela',
  'Tini-Mose',
  'Tina-Sam',
  'Pooya-Dehghan',
];

export const Filter: FunctionComponent<Props> = (props) => {
  const theme = useTheme();
  const [info, setInfo] = useState(['All Employees']);
  const [date, setDate] = useState('Today(Apr 3, 2024)');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const { data: employees, isLoading, isError } = useGetEmployees();
  console.log('employee: ', employees);
  const boxRef = useRef();
  const handleChangeEmployee = (event: SelectChangeEvent<string>) => {
    const value = event;
    const myVal = value.filter((val) => val !== 'All Employees');
    setInfo((prevState) =>
      typeof value === 'string' ? myVal.split(',') : myVal
    );
  };
  useEffect(() => {
    if (date === 'Custom Time Period') {
      setShowFilter(true);
    }
  }, [date]);

  return (
    <Grid
      container
      p={2}
      lg={12}
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        border: (theme) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme) => theme.palette.background.paper,
        width: '100%',
      }}
      direction='row'
      mt={4}
      mb={2}
      gap={2}
    >
      <Grid lg={4}>
        <Box ref={boxRef}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: 13,
            }}
            mb={1}
          >
            Date
          </Body2>
          <Select
            onChange={(value) => {
              setDate(value);
            }}
            value={date}
            fullWidth
          >
            {[
              { value: 'Today(Apr 3, 2024)', lable: 'Today(Apr 3, 2024)' },
              {
                value: 'Yesterday(Apr 2, 2024)',
                lable: 'Yesterday(Apr 2, 2024)',
              },
              {
                value: 'Custom Time Period',
                lable: 'Custom Time Period',
              },
            ].map((i) => (
              <MenuItem value={i.value}>{i.lable}</MenuItem>
            ))}
          </Select>
          {date === 'Custom Time Period' && showFilter && (
            <DateMenu
              handleClose={() => setShowFilter(false)}
              boxRef={boxRef}
              menueId='my secondary id'
              startDate={startDate}
              handleStartDate={(val) => setStartDate(val)}
              endData={endDate}
              handleEndData={(val) => setEndDate(val)}
            />
          )}
        </Box>
      </Grid>
      <Grid lg={4}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
            fontSize: 13,
          }}
          mb={1}
        >
          Employee
        </Body2>
        <Select
          value={info}
          defaultValue='Select markup tools'
          fullWidth
          onChange={handleChangeEmployee}
          name='branch'
          multiple
        >
          {employees?.results?.map((employee) => (
            <MenuItem key={employee.id} value={employee.name} sx={{ py: 0 }}>
              <Checkbox checked={info.indexOf(employee.name) > -1} />
              <ListItemText primary={employee.name} />
            </MenuItem>
          ))}
        </Select>
      </Grid>
      <Grid lg={2.5}>
        <Body2
          sx={{
            marginBottom: '.5rem',
          }}
        >
          &nbsp;
        </Body2>
        <Button variant='contained' size='small'>
          Generate
        </Button>
      </Grid>
      <Grid lg={0.5}>
        <Body2
          sx={{
            marginBottom: '.5rem',
          }}
        >
          &nbsp;
        </Body2>
        <IconButton
          onClick={() => props.showDrawer()}
          sx={{
            backgroundColor: (theme) => theme.palette.primary.main,
            boxShadow: (theme) => theme.shadows[13],
            '&:hover': {
              backgroundColor: (theme) => theme.palette.primary.main,
            },
            p: 1,
            borderRadius: '15px',
          }}
        >
          <FilterSvg />
        </IconButton>
      </Grid>
    </Grid>
  );
};
