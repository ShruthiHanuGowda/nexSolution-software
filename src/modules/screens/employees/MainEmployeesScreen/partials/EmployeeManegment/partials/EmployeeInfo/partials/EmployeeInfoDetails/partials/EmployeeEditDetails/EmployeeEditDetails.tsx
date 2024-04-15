import { FunctionComponent, useEffect, useState } from 'react';
import { Select } from '@mui/material';
import { useUpdateEmployeeMutation } from 'apis/Employee/EmployeeApi';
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
  Subtitle1,
  Switch,
} from '@flyksoft/design/components';

type employeeDetailsType = {
  id: string;
  image: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: {
    prefix: string;
    number: string;
  };
  userType: string;
  timeClockPin: string;
  employeeSince: string;
  isServiceProvider: boolean;
  enableOnlineBooking: boolean;
  requireCreditCard: boolean;
  gender: string;
  directLink: string;
};

export const EmployeeEditDetails: FunctionComponent<{
  onCancel: () => void;
  onEditSuccess: () => void;
  employeeDetails: employeeDetailsType;
  employeeId: string;
}> = (props) => {
  const [additionalOption, setAdditionalOption] = useState<boolean>(false);
  const [firstName, setFirstName] = useState('');
  const [userLastName, setUserLastName] = useState<string>('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [userType, setUserType] = useState('');
  const [timeClock, setTimeClock] = useState('');
  const [isServiceProvider, setIsServiceProvider] = useState(false);
  const [enableInOnlineBooking, setEnableInOnlineBooking] = useState(false);
  const [requireCredit, setRequireCredit] = useState(false);
  const [gender, setGender] = useState('');
  console.log('userType', userType);
  useEffect(() => {
    setFirstName(props?.employeeDetails?.firstName);
    setUserLastName(props?.employeeDetails?.lastName);
    setEmail(props?.employeeDetails?.email);
    setPhoneNumber(
      props?.employeeDetails?.phone.prefix +
        ' ' +
        props?.employeeDetails?.phone.number
    );
    setTimeClock(props?.employeeDetails?.timeClockPin);
    setIsServiceProvider(props?.employeeDetails?.isServiceProvider);
    setRequireCredit(props?.employeeDetails?.requireCreditCard);
    setEnableInOnlineBooking(props?.employeeDetails?.enableOnlineBooking);
    setGender(props?.employeeDetails?.gender);
    setUserType(props?.employeeDetails?.userType);
  }, [props.employeeDetails]);
  const [updateEmployee] = useUpdateEmployeeMutation();
  const handleChange = (newValue: React.SetStateAction<string>) => {
    setPhoneNumber(newValue);
  };
  const updateEmployeeSubmit = async () => {
    const phoneSplitedPrefix = phoneNumber.split(/\s(.+)/)[0];
    const phoneSplitedNumber = phoneNumber.split(/\s(.+)/)[1];
    const updateEmp = {
      id: props.employeeId,
      firstName: firstName,
      lastName: userLastName,
      email: email,
      phone: {
        prefix: phoneSplitedPrefix,
        number: phoneSplitedNumber.replace(/ /g, ''),
      },
      userType: userType,
      timeClockPin: timeClock,
      isServiceProvider: isServiceProvider,
      enableOnlineBooking: enableInOnlineBooking,
      requireCreditCard: requireCredit,
      gender: gender,
    };
    const result = await updateEmployee({
      updatedEmployee: updateEmp,
    });
    if (result?.data?.status) {
      props.onEditSuccess();
    }
  };
  return (
    <>
      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          borderRadius: (theme) => theme.spacing(3),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          boxShadow: (theme) => theme.shadows[17],
          p: 4,
          flex: 1,
        }}
      >
        <Subtitle1>Details</Subtitle1>

        <Box sx={{ display: 'grid', gap: 2, pt: 3 }}>
          <InputText
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            label='First name'
            type='text'
            size='small'
          />
          <InputText
            value={userLastName}
            onChange={(e) => setUserLastName(e.target.value)}
            label='Last name'
            type='text'
            size='small'
          />
          <InputText
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            label='Email'
            type='email'
            size='small'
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
            label='phone Number'
            value={phoneNumber}
            onChange={handleChange}
          />
          <Body2 mb={-2} fontSize={14} sx={{ color: '#101010' }}>
            User Type
          </Body2>
          <Select
            onChange={(e) => setUserType(e.target.value)}
            value={userType}
            fullWidth
          >
            {[
              { value: 'normal', label: 'normal' },
              { value: 'admin', label: 'admin' },
            ].map((i) => (
              <MenuItem value={i.value}>{i.label}</MenuItem>
            ))}
          </Select>
          <InputText
            onChange={(e) => setTimeClock(e.target.value)}
            value={timeClock}
            label='Time clock pin'
            size='small'
          />
          <FormControlLabel
            sx={{
              alignItems: 'center',
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                checked={isServiceProvider}
                onChange={() => setIsServiceProvider(!isServiceProvider)}
                sx={{ mr: 2 }}
                size='medium'
              />
            }
            label='Is service provider'
          />
          <FormControlLabel
            sx={{
              alignItems: 'center',
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                checked={enableInOnlineBooking}
                onChange={() =>
                  setEnableInOnlineBooking(!enableInOnlineBooking)
                }
                sx={{ mr: 2 }}
                size='medium'
              />
            }
            label='Enable in online booking'
          />

          {!additionalOption && (
            <ButtonBase
              sx={{ justifyContent: 'flex-start' }}
              onClick={() => setAdditionalOption(true)}
            >
              <Body1 sx={{ color: (theme) => theme.palette.primary.main }}>
                Additional options
              </Body1>
            </ButtonBase>
          )}
          {additionalOption && (
            <>
              <FormControlLabel
                sx={{
                  alignItems: 'center',
                  '& .MuiTypography-root': {
                    fontSize: '16px',
                    fontWeight: 500,
                  },
                }}
                control={
                  <Switch
                    checked={requireCredit}
                    onChange={(e) => setRequireCredit(!requireCredit)}
                    sx={{ mr: 2 }}
                    size='medium'
                  />
                }
                label='Require a credit card in online booking'
              />
              <Body2 fontSize={14} fontWeight={500} sx={{ color: '#808080' }}>
                Turn off this setting if you don’t want to collect credit cards
                for services booked with this employee online.
              </Body2>
              <Body2 mb={-2} fontSize={14} sx={{ color: '#101010' }}>
                Gender
              </Body2>
              <Select
                onChange={(e) => setGender(e.target.value)}
                value={gender}
                fullWidth
              >
                {[
                  { value: 'female', lable: 'Female' },
                  { value: 'male', lable: 'Male' },
                  { value: 'nonBinary', lable: 'nonBinary' },
                ].map((i) => (
                  <MenuItem value={i.value}>{i.lable}</MenuItem>
                ))}
              </Select>
            </>
          )}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 2,
              pt: 3,
            }}
          >
            <Button onClick={props.onCancel} variant='outlined'>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
              onClick={() => updateEmployeeSubmit()}
            >
              Save
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
