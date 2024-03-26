import { useState } from 'react';

import { Grid, Box, ButtonBase, Subtitle1 } from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import {
  Body2,
  MenuItem,
  Select,
} from '@flyksoft/design';
import { FormLabel } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import {
  Button,
} from '@flyksoft/design/components';

interface IInfoModal {
  location: string[];
  employee: string[];
  dataRange: string;
}
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: 48 * 4.5 + 8,
      width: 250,
    },
  },
};

const LOCATIONS = ['Beautiful Minds Salon', 'Beautiful Minds Salon Business Bay'];
const EMPLOYEES = ['Saniya-V', 'Maria-Ela', 'Tini-Mose', 'Tina-Sam'];

export const SetModal = (props: {
  onClose: () => void;
}) => {
  const [info, setInfo] = useState<IInfoModal>({
    location: ['Beautiful Minds Salon'],
    employee: ['Saniya-V'],
    dataRange: 'Today(Feb 5, 2024)',
  });
  const handleChangeLocation = (event: SelectChangeEvent<typeof branch>) => {
    const value = event;
    setInfo(prevState => ({ ...prevState, location: typeof value === 'string' ? value.split(',') : value }));
  };
  const handleChangeEmployee = (event: SelectChangeEvent<typeof branch>) => {
    const value = event;
    setInfo(prevState => ({ ...prevState, employee: typeof value === 'string' ? value.split(',') : value }));
  };
  return (
    <>
      <Box
        sx={{
          position: 'absolute' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 600,
          backgroundColor: '#101010CC',
          bgcolor: 'background.paper',
          borderRadius: (theme) => theme.spacing(3.5),
          boxShadow: 24,
          p: 4,
          pb: 10,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
        }}
      >
        <ButtonBase sx={{
          position: 'absolute',
          top: '1rem',
          right: '1rem'
        }}
          onClick={() => props.onClose()}
        >
          <CloseSvg />
        </ButtonBase>
        <Subtitle1 sx={{ pb: 4 }}>Set Days Off</Subtitle1>
        <Subtitle1 fontWeight={600} fontSize={16} sx={{
          color: '#808080',
          width: '500px'
        }}>
          Select the employee and date range to use.Normal employee
          schedules will be overridden and they will be unavailable
          in online booking on these dates.
        </Subtitle1>
        <Grid sx={{ width: '500px' }} mt={3}>
          <Box sx={{ width: '100%' }}>
            <Body2 sx={{
              marginBottom: '.5rem',
              marginTop: '.4rem',
              color: '#808080',
              fontWeight: 500,
              fontSize: '14px',
            }}>Location(s)</Body2>
            <Select
              value={info.location}
              defaultValue='Select markup tools'
              fullWidth
              onChange={handleChangeLocation}
              name='branch'
              renderValue={(selected) => selected.join(', ')}
              multiple
              MenuProps={MenuProps}
            >
              {
                LOCATIONS.map((location) => (
                  <MenuItem key={location} value={location} sx={{ py: 0 }}>
                    <Checkbox checked={info.location.indexOf(location) > -1} />
                    <ListItemText primary={location} />
                  </MenuItem>
                ))
              }
            </Select>
          </Box>
          <Box mt={3}>
            <Body2 sx={{
              marginTop: '.4rem',
              marginBottom: '.5rem',
              color: '#808080',
              fontWeight: 500,
              fontSize: '14px',
            }}>Employee(s)</Body2>
            <Select
              value={info.employee}
              defaultValue='Select markup tools'
              fullWidth
              onChange={handleChangeEmployee}
              name='branch'
              multiple
              renderValue={(selected) => {
                if (selected.length === 0) {
                  return <em>Placeholder</em>;
                }

                return selected.join(', ');
              }}
              MenuProps={MenuProps}
            >
              {
                EMPLOYEES.map((employee) => (
                  <MenuItem key={employee} value={employee} sx={{ py: 0 }}>
                    <Checkbox checked={info.employee.indexOf(employee) > -1} />
                    <ListItemText primary={employee} />
                  </MenuItem>
                ))
              }
            </Select>
          </Box>
          <Box mt={3}>
            <FormLabel sx={{
              marginBottom: '1rem', marginTop: '.4rem', color: '#808080', fontWeight: 500, fontSize: '14px'
            }}>Date range</FormLabel>
            <Select onChange={(value) => setInfo((prevState) => ({ ...prevState, dataRange: value }))} sx={{
              marginTop: '.4rem'
            }} value={info.dataRange} fullWidth>
              {[
                { value: 'Today(Feb 5, 2024)', lable: 'Today(Feb 5, 2024)' },
                { value: 'Tomorrow(Feb 6, 2024)', lable: 'Tomorrow(Feb 6, 2024)' },
                { value: 'This week', lable: 'This week' },
                { value: 'Next week', lable: 'Next week' },
                { value: 'Custom time period', lable: 'Custom time period' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
            {
              info.dataRange === 'Custom time period' &&
              <Box mt={2} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row' }}>
                <Select sx={{ width: '230px' }} label='Start date' value='Mon, Jan 29, 2024' onChange={(e) => console.log()} fullWidth>
                  {[
                    { value: 'Sat, feb 5, 2024', lable: 'Sat, feb 5, 2024' },
                    { value: 'Mon, feb 5, 2024', lable: 'Mon, feb 5, 2024' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
                <Select sx={{ width: '230px' }} label='End date' value='Mon, feb 5, 2024' onChange={(e) => console.log()} fullWidth>
                  {[
                    { value: 'Mon, feb 5, 2024', lable: 'Mon, feb 5, 2024' },
                    { value: 'Sat, feb 5, 2024', lable: 'Sat, feb 5, 2024' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Box>
            }
          </Box>
          <Box mt={4} sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}>
            <Button variant='outlined' onClick={() => props.onClose()}>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              onClick={() => props.onClose()}
            >
              Submit
            </Button>
          </Box>
        </Grid>
      </Box>
    </>
  );
};
