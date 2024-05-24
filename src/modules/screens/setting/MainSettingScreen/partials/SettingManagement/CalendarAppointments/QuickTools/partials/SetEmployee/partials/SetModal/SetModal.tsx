import { useEffect, useState } from 'react';
import {
  Button,
  FormLabel,
  Select,
  SelectChangeEvent,
  styled,
} from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import { DatePicker } from '@mui/x-date-pickers';
import { useGetEmployees } from 'apis/Employee/EmployeeApis';
import { useGetBranches } from 'apis/settings/Business/branch';
import { useCreateNotWorking } from 'apis/settings/CalendarAndAppointments/Branch/BranchApi';
import dayjs from 'dayjs';
import { useFormik } from 'formik';
import moment from 'moment';
import { notWorkingSchema } from 'schemas';

import {
  Body2,
  Box,
  ButtonBase,
  Grid,
  MenuItem,
  Subtitle1,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';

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
  const [info, setInfo] = useState('Today(Feb 5, 2024)');

  const [selectedLocations, setSelectedLocations] = useState<LocationObj[]>([]);
  const [selectedEmployees, setSelectedEmployees] = useState<EmployeeObj[]>([]);
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: '',
  });

  const { branches } = useGetBranches();
  const { data: employees } = useGetEmployees('', false);

  const handleChangeLocation = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value as string[];
    const selectedBranches = branches.filter((branch) =>
      value.includes(branch.name)
    );
    setFieldValue(
      'branches',
      selectedBranches.map((loc) => loc.id)
    );
    setSelectedLocations(selectedBranches);
  };

  const selectedLocNames = selectedLocations.map((loc) => loc.name);

  const handleChangeEmployee = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value as string[];
    const selectedEmps = employees?.results?.filter((emp) =>
      value.includes(emp.name)
    );
    setFieldValue(
      'employees',
      selectedEmps.map((emp) => emp.id)
    );
    setSelectedEmployees(selectedEmps || []);
  };

  const selectedEmpNames = selectedEmployees.map((emp) => emp.name);
  const handleDateRangeChange = (value: string) => {
    setInfo(value);
    switch (value) {
      case 'Today':
        setDateRange({
          startDate: moment().format('YYYY-MM-DD'),
          endDate: moment().format('YYYY-MM-DD'),
        });
        setFieldValue('startDate', moment().format('YYYY-MM-DD'));
        setFieldValue('endDate', moment().format('YYYY-MM-DD'));
        break;
      case 'Tomorrow':
        setDateRange({
          startDate: moment().add(1, 'days').format('YYYY-MM-DD'),
          endDate: moment().add(1, 'days').format('YYYY-MM-DD'),
        });
        setFieldValue(
          'startDate',
          moment().add(1, 'days').format('YYYY-MM-DD')
        );
        setFieldValue('endDate', moment().add(1, 'days').format('YYYY-MM-DD'));
        break;
      case 'This week':
        setDateRange({
          startDate: moment().startOf('week').format('YYYY-MM-DD'),
          endDate: moment().endOf('week').format('YYYY-MM-DD'),
        });
        setFieldValue(
          'startDate',
          moment().startOf('week').format('YYYY-MM-DD')
        );
        setFieldValue('endDate', moment().endOf('week').format('YYYY-MM-DD'));
        break;
      case 'Next week':
        setDateRange({
          startDate: moment()
            .add(1, 'week')
            .startOf('week')
            .format('YYYY-MM-DD'),
          endDate: moment().add(1, 'week').endOf('week').format('YYYY-MM-DD'),
        });
        setFieldValue(
          'startDate',
          moment().add(1, 'week').startOf('week').format('YYYY-MM-DD')
        );
        setFieldValue(
          'endDate',
          moment().add(1, 'week').endOf('week').format('YYYY-MM-DD')
        );
        break;
      case 'Custom time period':
        setDateRange({
          startDate: '',
          endDate: '',
        });
    }
  };
  const {
    handleCreateNotWorking,
    isLoading: createNotWorkingLoading,
    isSuccess,
  } = useCreateNotWorking();

  const onSubmit = async () => {
    await handleCreateNotWorking({
      branches: selectedLocations.map((loc) => loc.id),
      employees: selectedEmployees.map((loc) => loc.id),
      startDate: dateRange?.startDate,
      endDate: dateRange?.endDate,
    });
  };
  useEffect(() => {
    if (isSuccess) {
      props.onClose();
    }
  }, [isSuccess]);

  const handleSelectAllLocations = () => {
    const selectedBranches = branches;
    setFieldValue(
      'branches',
      selectedBranches.map((loc) => loc.id)
    );
    setSelectedLocations(selectedBranches);
  };

  const handleSelectAllEmployees = () => {
    const selectedEmps = employees?.results;
    setFieldValue(
      'employees',
      selectedEmps.map((emp) => emp.id)
    );
    setSelectedEmployees(selectedEmps || []);
  };

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    setValues,
    resetForm,
  } = useFormik({
    initialValues: {
      branches: [],
      employees: [],
      startDate: '',
      endDate: '',
    },
    validationSchema: notWorkingSchema,
    onSubmit,
  });
  useEffect(() => {}, [values, errors]);
  return (
    <>
      <form onSubmit={handleSubmit} autoComplete='off'>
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
                id='demo-multiple-checkbox-branches-setmodal'
                onChange={handleChangeLocation}
                name='branches'
                renderValue={(selected) => selected.join(', ')}
                multiple
                MenuProps={MenuProps}
              >
                {branches?.map((brnch) => (
                  <MenuItem key={brnch.id} value={brnch.name} sx={{ py: 0 }}>
                    <Checkbox checked={selectedLocNames.includes(brnch.name)} />
                    <ListItemText primary={brnch.name} />
                  </MenuItem>
                ))}

                <Box
                  sx={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between ',
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                  mt={2}
                >
                  <Body2
                    ml={1}
                    sx={{
                      borderBottom: '1px solid black',
                      width: 'fit-content',
                      cursor: 'pointer',
                    }}
                    onClick={() => handleSelectAllLocations()}
                  >
                    Select all
                  </Body2>
                  <Body2 mr={1}>Done</Body2>
                </Box>
              </Select>
              {errors.branches && touched.branches && (
                <ErrorTitle>{errors.branches}</ErrorTitle>
              )}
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
                fullWidth
                onChange={handleChangeEmployee}
                name='employees'
                multiple
                MenuProps={MenuProps}
                renderValue={(selected) => selected.join(', ')}
              >
                {employees?.results?.map((employee) => (
                  <MenuItem
                    key={employee.id}
                    value={employee.name}
                    sx={{ py: 0 }}
                  >
                    <Checkbox
                      checked={selectedEmpNames.includes(employee.name)}
                    />
                    <ListItemText primary={employee.name} />
                  </MenuItem>
                ))}
                <Box
                  sx={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between ',
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                  mt={2}
                >
                  <Body2
                    ml={1}
                    sx={{
                      borderBottom: '1px solid black',
                      width: 'fit-content',
                      cursor: 'pointer',
                    }}
                    onClick={() => handleSelectAllEmployees()}
                  >
                    Select all
                  </Body2>
                  <Body2 mr={1}>Done</Body2>
                </Box>
              </Select>
              {errors.employees && touched.employees && (
                <ErrorTitle>{errors.employees}</ErrorTitle>
              )}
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
                onChange={(e) => handleDateRangeChange(e.target.value)}
                sx={{
                  marginTop: '.4rem',
                }}
                value={info}
                fullWidth
              >
                {[
                  { value: 'Today', lable: 'Today' },
                  {
                    value: 'Tomorrow',
                    lable: 'Tomorrow',
                  },
                  { value: 'This week', lable: 'This week' },
                  { value: 'Next week', lable: 'Next week' },
                  { value: 'Custom time period', lable: 'Custom time period' },
                ].map((i) => (
                  <MenuItem key={i.value} value={i.value}>
                    {i.lable}
                  </MenuItem>
                ))}
              </Select>
              {info === 'Custom time period' && (
                <Grid mt={4} container justifyContent={'space-between'}>
                  <Grid item lg={5.5}>
                    <StyledDatePicker
                      value={dayjs(dateRange.startDate)}
                      onChange={(date) => {
                        if (date && dayjs(date).isValid()) {
                          setDateRange((prevState) => ({
                            ...prevState,
                            startDate: date,
                          }));
                          setFieldValue('startDate', date);
                        }
                      }}
                    />
                  </Grid>
                  <Grid item lg={5.5}>
                    <StyledDatePicker
                      value={dayjs(dateRange.endDate)}
                      onChange={(date) => {
                        if (date && dayjs(date).isValid()) {
                          setDateRange((prevState) => ({
                            ...prevState,
                            endDate: date,
                          }));
                          setFieldValue('endDate', date);
                        }
                      }}
                    />
                  </Grid>
                </Grid>
              )}

              {errors.endDate && touched.endDate && (
                <ErrorTitle>please put correct dates</ErrorTitle>
              )}
            </Box>
            <Box
              mt={3}
              sx={{ display: 'flex', justifyContent: 'center', gap: 2, py: 4 }}
            >
              <Button variant='outlined' onClick={() => props.onClose()}>
                Cancel
              </Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                disabled={createNotWorkingLoading || isSubmitting}
                type='submit'
              >
                Submit
              </Button>
            </Box>
          </Grid>
        </Box>
      </form>
    </>
  );
};

const StyledDatePicker = styled(DatePicker)({
  '& .MuiInputBase-root input': {
    padding: '8px',
  },
  '& .MuiButtonBase-root': {
    padding: '4px',
  },
});
const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
});
