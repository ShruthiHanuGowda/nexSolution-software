import { useState } from 'react';
import { FormLabel, SelectChangeEvent } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import { useGetEmployees } from 'apis/Employee/EmployeeApis';
import { useGetBranches } from 'apis/settings/Business/branch';

import {
  Body2,
  Box,
  ButtonBase,
  Grid,
  MenuItem,
  Select,
  Subtitle1,
} from '@flyksoft/design';
import { Button } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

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

type LocationObj = {
  id: string;
  name: string;
};

type EmployeeObj = {
  id: string;
  name: string;
};

export const SetModal = (props: { onClose: () => void }) => {
  const [info, setInfo] = useState<IInfoModal>({
    location: ['Beautiful Minds Salon'],
    employee: ['Saniya-V'],
    dataRange: 'Today(Feb 5, 2024)',
  });

  const [selectedLocations, setSelectedLocations] = useState<LocationObj[]>([]);
  const [selectedEmployees, setSelectedEmployees] = useState<EmployeeObj[]>([]);
  const [dateRangeStart, setDateRangeStart] = useState<string>('');
  const [dateRangeEnd, setDateRangeEnd] = useState<string>('');

  const { branches } = useGetBranches();
  const { data: employees } = useGetEmployees('', false);

  const handleChangeLocation = (event: SelectChangeEvent<string>) => {
    const value = event;
    const selectedBranches = branches.filter((branch) =>
      value.includes(branch.name)
    );
    const selectedBranchIds = selectedBranches.map((branch) => branch.id);
    setSelectedLocations(selectedBranchIds);
  };

  const locationNames = () => {
    let names = [];
    names = selectedLocations.map((selLoc) =>
      branches?.find((brnch) => brnch.id === selLoc)
    );
    return names;
  };

  const selectedLocNames = locationNames().map((loc) => loc.name + ', ');

  const handleChangeEmployee = (event: SelectChangeEvent<string>) => {
    const value = event;
    const selectedEmployees = employees?.results?.filter((emp) =>
      value?.includes(emp.name)
    );
    const selectedEmpIds = selectedEmployees?.map((emp) => emp.id);
    setSelectedEmployees(selectedEmpIds);
  };

  const employeeList = () => {
    let emps = [];
    emps = selectedEmployees?.map((selEmp) =>
      employees?.results?.find((emp) => emp.id === selEmp)
    );
    return emps;
  };
  const selectedEmpNames = employeeList()?.map((emp) => emp?.name + ', ');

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
        <ButtonBase
          sx={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
          }}
          onClick={() => props.onClose()}
        >
          <CloseSvg />
        </ButtonBase>
        <Subtitle1 sx={{ pb: 4 }}>Set Days Off</Subtitle1>
        <Subtitle1
          fontWeight={600}
          fontSize={16}
          sx={{
            color: '#808080',
            width: '500px',
          }}
        >
          Select the employee and date range to use.Normal employee schedules
          will be overridden and they will be unavailable in online booking on
          these dates.
        </Subtitle1>
        <Grid sx={{ width: '500px' }} mt={3}>
          <Box sx={{ width: '100%' }}>
            <Body2
              sx={{
                marginBottom: '.5rem',
                marginTop: '.4rem',
                color: '#808080',
                fontWeight: 500,
                fontSize: '14px',
              }}
            >
              Location(s)
            </Body2>
            <Select
              value={selectedLocNames}
              fullWidth
              onChange={(value) => handleChangeLocation(value)}
              name='branch'
              multiple
              MenuProps={MenuProps}
            >
              {branches?.map((brnch) => (
                <MenuItem key={brnch.id} value={brnch.name} sx={{ py: 0 }}>
                  <Checkbox
                    checked={locationNames()?.some(
                      (loc) => loc.id === brnch.id
                    )}
                  />
                  <ListItemText primary={brnch.name} />
                </MenuItem>
              ))}
            </Select>
          </Box>
          <Box mt={3}>
            <Body2
              sx={{
                marginTop: '.4rem',
                marginBottom: '.5rem',
                color: '#808080',
                fontWeight: 500,
                fontSize: '14px',
              }}
            >
              Employee(s)
            </Body2>
            <Select
              value={selectedEmpNames}
              defaultValue='Select markup tools'
              fullWidth
              onChange={handleChangeEmployee}
              name='branch'
              multiple
              MenuProps={MenuProps}
            >
              {employees?.results?.map((employee) => (
                <MenuItem
                  key={employee.id}
                  value={employee.name}
                  sx={{ py: 0 }}
                >
                  <Checkbox
                    checked={locationNames()?.some((emp) => emp.id === emp.id)}
                  />
                  <ListItemText primary={employee.name} />
                </MenuItem>
              ))}
            </Select>
          </Box>
          <Box mt={3}>
            <FormLabel
              sx={{
                marginBottom: '1rem',
                marginTop: '.4rem',
                color: '#808080',
                fontWeight: 500,
                fontSize: '14px',
              }}
            >
              Date range
            </FormLabel>
            <Select
              onChange={(value) =>
                setInfo((prevState) => ({ ...prevState, dataRange: value }))
              }
              sx={{
                marginTop: '.4rem',
              }}
              value={info.dataRange}
              fullWidth
            >
              {[
                { value: 'Today(Feb 5, 2024)', lable: 'Today' },
                {
                  value: 'Tomorrow(Feb 6, 2024)',
                  lable: 'Tomorrow(Feb 6, 2024)',
                },
                { value: 'This week', lable: 'This week' },
                { value: 'Next week', lable: 'Next week' },
                { value: 'Custom time period', lable: 'Custom time period' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
            {info.dataRange === 'Custom time period' && (
              <Box
                mt={2}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexDirection: 'row',
                }}
              >
                <Select
                  sx={{ width: '230px' }}
                  label='Start date'
                  value='Mon, Jan 29, 2024'
                  onChange={(e) => console.log()}
                  fullWidth
                >
                  {[
                    { value: 'Sat, feb 5, 2024', lable: 'Sat, feb 5, 2024' },
                    { value: 'Mon, feb 5, 2024', lable: 'Mon, feb 5, 2024' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
                <Select
                  sx={{ width: '230px' }}
                  label='End date'
                  value='Mon, feb 5, 2024'
                  onChange={(e) => console.log()}
                  fullWidth
                >
                  {[
                    { value: 'Mon, feb 5, 2024', lable: 'Mon, feb 5, 2024' },
                    { value: 'Sat, feb 5, 2024', lable: 'Sat, feb 5, 2024' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Box>
            )}
          </Box>
          <Box
            mt={4}
            sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}
          >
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
