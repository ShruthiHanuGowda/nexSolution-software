import { useState } from 'react';
import { useCreateEmployeeMutation } from 'apis/Employee/EmployeeApi';
import { useSetAtom } from 'jotai';
import { MuiTelInput } from 'mui-tel-input';

import {
  Body1,
  Body2,
  Box,
  Button,
  ButtonBase,
  FormControlLabel,
  InputText,
  MenuItem,
  Select,
  Subtitle2,
  Switch,
} from '@flyksoft/design';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const AddEmployee = () => {
  const [createEmployee] = useCreateEmployeeMutation();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [userType, setUserType] = useState('');
  const [timeClock, setTimeClock] = useState('');
  const [isServiceProvider, setIsServiceProvider] = useState(false);
  const [enableInOnlineBooking, setEnableInOnlineBooking] = useState(false);
  const [requireCredit, setRequireCredit] = useState(false);
  const [gender, setGender] = useState('');
  const [prefix, setPrefix] = useState('');

  const setAlert = useSetAtom(alertAtom);

  const handleChange = (newValue: React.SetStateAction<string>) => {
    setPrefix(newValue);
  };
  function onEmployeeCreationSuccess() {
    setFirstName('');
    setLastName('');
    setEmail('');
    setUserType('');
    setTimeClock('');
    setIsServiceProvider(false);
    setEnableInOnlineBooking(false);
    setRequireCredit(false);
    setGender('');
    setPrefix('');
    setAlert({
      open: true,
      message: 'Employee added successfully',
      severity: 'success',
    });
  }
  const createEmployeeSubmit = async () => {
    const phoneSplitedPrefix = prefix.split(/\s(.+)/)[0];
    const phoneSplitedNumber = prefix.split(/\s(.+)/)[1];
    const createResult = await createEmployee({
      firstName: firstName,
      lastName: lastName,
      email: email,
      phone: {
        prefix: phoneSplitedPrefix,
        number: phoneSplitedNumber.replace(/ /g, ''),
      },
      userType: userType.toLocaleLowerCase(),
      timeClockPin: timeClock,
      isServiceProvider: isServiceProvider,
      enableOnlineBooking: enableInOnlineBooking,
      requireCreditCard: requireCredit,
      gender: gender.toLocaleLowerCase(),
    });
    if (createResult.data.status) {
      onEmployeeCreationSuccess();
    }
  };
  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.default,
        borderRadius: (theme) => theme.spacing(3),
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        boxShadow: (theme) => theme.shadows[17],

        mx: { lg: 10, xs: 2 },
        my: { lg: 4.5, xs: 2 },
        py: { lg: 4, xs: 2 },
        px: { lg: 7, xs: 3 },
      }}
    >
      <Subtitle2>New Employee</Subtitle2>
      <Box
        sx={{
          pt: 3,
          display: 'grid',
          gap: 3,
        }}
      >
        <InputText
          size='small'
          label='First name'
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        <InputText
          size='small'
          label='Last name'
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
        <InputText
          size='small'
          label='Email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <MuiTelInput
          defaultCountry='AE'
          sx={{
            '& .MuiButtonBase-root': {
              border: 'none',
              backgroundColor: 'inherit',
              borderRadius: 0,
              '&:hover': {
                backgroundColor: 'transparent',
              },
            },
          }}
          size='small'
          label='Phone Number'
          value={prefix}
          onChange={handleChange}
        />
        <Body2 mb={-2} fontSize={14} sx={{ color: '#101010' }}>
          User Type
        </Body2>
        <Select
          defaultValue='None'
          fullWidth
          onChange={(value) => setUserType(value)}
        >
          {[
            { value: 'Normal', lable: 'Normal' },
            { value: 'Admin', lable: 'Admin' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
        <InputText
          size='small'
          label='Time clock pin'
          value={timeClock}
          onChange={(e) => setTimeClock(e.target.value)}
        />
        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              defaultChecked={true}
              sx={{ mr: 2 }}
              size='medium'
              checked={isServiceProvider}
              onChange={() => setIsServiceProvider(!isServiceProvider)}
            />
          }
          label='Is service provider'
        />

        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              defaultChecked={true}
              sx={{ mr: 2 }}
              size='medium'
              checked={enableInOnlineBooking}
              onChange={() => setEnableInOnlineBooking(!enableInOnlineBooking)}
            />
          }
          label='Enable in online booking'
        />

        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              defaultChecked={true}
              sx={{ mr: 2 }}
              size='medium'
              checked={requireCredit}
              onChange={() => setRequireCredit(!requireCredit)}
            />
          }
          label='Require a credit card in online booking'
        />
        <ButtonBase sx={{ justifyContent: 'start' }}>
          <Body1 sx={{ color: (theme) => theme.palette.primary.main }}>
            Additional options
          </Body1>
        </ButtonBase>
        <Body2 mb={-2} fontSize={14} sx={{ color: '#101010' }}>
          Gender
        </Body2>
        <Select fullWidth value={gender} onChange={(value) => setGender(value)}>
          {[
            { value: 'male', lable: 'male' },
            { value: 'female', lable: 'female' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
        <Body2
          sx={{
            color: (theme) => theme.palette.text.secondary,
            fontWeight: 500,
          }}
        >
          Turn off this setting if you don’t want to collect credit cards for
          services booked with this employee online.
        </Body2>
        <Box
          sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, pt: 2.5 }}
        >
          <Button variant='outlined'>Cancel</Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 3 }}
            variant='contained'
            onClick={() => createEmployeeSubmit()}
          >
            Create
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
