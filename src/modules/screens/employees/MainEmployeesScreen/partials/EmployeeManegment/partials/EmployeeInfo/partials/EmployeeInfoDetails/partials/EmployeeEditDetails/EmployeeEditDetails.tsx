import { useState, FunctionComponent } from 'react';

import {
  Body1,
  Box,
  Button,
  ButtonBase,
  FormControlLabel,
  InputText,
  MenuItem,
  Select,
  Subtitle1,
  Switch,
  Body2,
} from '@flyksoft/design/components';
import { useEffect } from 'react';
import { useUpdateEmployeeMutation } from 'apis/Employee/EmployeeApi';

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
  enableInOnlineBooking: boolean;
  requireACreditCardInOnline: boolean;
  gender: string;
  directLink: string;
};

export const EmployeeEditDetails: FunctionComponent<{
  onCancel: () => void;
  employeeDetails: employeeDetailsType;
  employeeId: string;
}> = (props) => {
  const [additionalOption, setAdditionalOption] = useState<boolean>(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [userType, setUserType] = useState('');
  const [timeClock, setTimeClock] = useState('');
  const [isServiceProvider, setIsServiceProvider] = useState(false);
  const [enableInOnlineBooking, setEnableInOnlineBooking] = useState(false);
  const [requireCredit, setRequireCredit] = useState(false);
  const [gender, setGender] = useState('');

  useEffect(() => {
    setFirstName(props?.employeeDetails?.firstName);
    setLastName(props?.employeeDetails?.lastName);
    setEmail(props?.employeeDetails?.email);
    setPhoneNumber(
      props?.employeeDetails?.phone.prefix +
        props?.employeeDetails?.phone.number
    );
    setTimeClock(props?.employeeDetails?.timeClockPin);
    setIsServiceProvider(props?.employeeDetails?.isServiceProvider);
    setRequireCredit(props?.employeeDetails?.requireACreditCardInOnline);
    setGender(props?.employeeDetails?.gender);
    setUserType(props?.employeeDetails?.userType);
  }, [props.employeeDetails]);

  const [updateEmployee] = useUpdateEmployeeMutation();

  const updateEmployeeSubmit = async () => {
    let updateEmp = {
      id: props.employeeId,
      firstName: firstName,
      lastName: lastName,
      email: email,
      phone: phoneNumber,
      userType: userType,
      timeClockPin: timeClock,
      isServiceProvider: isServiceProvider,
      enableInOnlineBooking: enableInOnlineBooking,
      requireACreditCardInOnline: false,
      gender: gender,
    };
    console.log('updateEmp&*&*: ', updateEmp);
    const updatedEmployee = await updateEmployee(updateEmp);
    console.log('updatedEmployee: ', updatedEmployee);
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
            value={lastName}
            onChange={(e) => setLastName(e.target.vlaue)}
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
          <InputText
            onChange={(e) => setPhoneNumber(e.target.value)}
            value={phoneNumber}
            label='Phone number'
            size='small'
          />
          <Select
            onChange={(value) => setUserType(value)}
            value={userType}
            label='User type'
            fullWidth
          >
            {[
              { value: 'normal', lable: 'Normal' },
              { value: 'admin', lable: 'Admin' },
            ].map((i) => (
              <MenuItem value={i.value}>{i.lable}</MenuItem>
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
                    onChange={(e) => setRequireCredit(e.target.value)}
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
              <Select
                onChange={(value) => setGender(value)}
                value={gender}
                label='Gender'
                fullWidth
              >
                {[
                  { value: 'female', lable: 'Female' },
                  { value: 'male', lable: 'Male' },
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
