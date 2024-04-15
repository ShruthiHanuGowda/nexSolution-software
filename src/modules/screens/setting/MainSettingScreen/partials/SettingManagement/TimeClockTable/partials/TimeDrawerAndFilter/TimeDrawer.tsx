import { useState, FunctionComponent } from 'react';
import {
  Body2,
  Box,
  Button,
  ButtonBase,
  Drawer,
  MenuItem,
  Select,
  Subtitle2,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import {
  ListItemText,
  ListItem,
  List,
} from '@flyksoft/design/components/importer';
import { Autocomplete } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { TextField } from '@mui/material';

const employeeList = [
  'All employee',
  'Saniya-V',
  'Tini-Mose',
  'Tina-Sam',
  'Maria-Ela'
]

export const TimeDrawer: FunctionComponent<any> = (
  props
) => {
  const [employeeVal, setEmployeeVal] = useState('');
  const [timePeriod, setTimePeriod] = useState('');
  console.log('employeeVal:', employeeVal)
  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        overflow: 'hidden',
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
        <Subtitle2>Filter</Subtitle2>
      </Box>
      <Box sx={{ display: 'grid', gap: 4 }}>
        <Select label='Location' value='All Location' fullWidth>
          {[
            { value: 'All location', lable: 'All location' },
            { value: 'Beautiful Minds Salon', lable: 'Beautiful Minds Salon' },
            { value: 'Beautiful Minds Salon Business Bay', lable: 'Beautiful Minds Salon Business Bay' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
        <Body2 sx={{
          color: '#808080',
          marginBottom: '-5rem',
          padding: 0,
        }}
          fontSize={14}
          fontWeight={600}
        >
          Employee
        </Body2>
        <Autocomplete
          disablePortal
          id='combo-box-demo'
          options={employeeList}
          sx={{ width: 320, marginTop: '-1rem' }}
          onChange={(event, newValue) => {
            console.log('newValue')
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              value={employeeVal}
              onChange={(e) => setEmployeeVal(e)
              }
              placeholder='Search service...'
              label='employee'
            />
          )}
        />
        <Select
          label='Time Period'
          value={timePeriod}
          defaultValue={"All time"}
          onChange={(e) => {
            setTimePeriod(e)
          }}
          fullWidth
        >
          {[
            { value: 'All time', lable: 'All time' },
            { value: 'Today', lable: 'Today' },
            { value: 'Yesterday', lable: 'Yesterday' },
            { value: 'This week', lable: 'This week' },
            { value: 'Last week', lable: 'Last week' },
            { value: 'Custom time period', lable: 'Custom time period' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>

        {
          timePeriod === 'Custom time period' &&
          <>
            <Select label='Start date' value='Mon, Jan 29, 2024' onChange={(e) => console.log()} fullWidth>
              {[
                { value: 'Sat, feb 5, 2024', lable: 'Sat, feb 5, 2024' },
                { value: 'Mon, feb 5, 2024', lable: 'Mon, feb 5, 2024' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
            <Select label='End date' value='Mon, feb 5, 2024' onChange={(e) => console.log()} fullWidth>
              {[
                { value: 'Mon, feb 5, 2024', lable: 'Mon, feb 5, 2024' },
                { value: 'Sat, feb 5, 2024', lable: 'Sat, feb 5, 2024' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </>
        }

        <Select label='Sort By' value='Date' fullWidth>
          {[
            { value: 'Date', lable: 'Date' },
            { value: 'Employee', lable: 'Employee' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
        <Box mt={20} sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}>
          <Button variant='outlined'>Cancel</Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 4 }}
            variant='contained'
          >
            Apply
          </Button>
        </Box>
      </Box >
    </Box >
  );
  return (
    <>
      <div >
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '360px', xs: '100%' },
              overflow: 'hidden'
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
