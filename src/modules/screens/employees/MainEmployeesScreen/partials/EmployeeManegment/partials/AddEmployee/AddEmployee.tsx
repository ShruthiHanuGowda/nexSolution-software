import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Button, Select, styled } from '@mui/material';
import { useTheme } from '@mui/system';
import { DatePicker } from '@mui/x-date-pickers';
import { useAddEmployee } from 'apis/Employee/EmployeeApis';
import dayjs from 'dayjs';
import { useFormik } from 'formik';
import { MuiTelInput } from 'mui-tel-input';
import { employeeSchema } from 'schemas';

import {
  Body1,
  Body2,
  Box,
  ButtonBase,
  FormControlLabel,
  Grid,
  InputText,
  MenuItem,
  Subtitle2,
  Switch,
} from '@flyksoft/design';
import { ROUTES } from '@flyksoft/routes/router';
export const AddEmployee = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { addEmployee, isLoading, isError, isSuccess } = useAddEmployee();
  const onSubmit = async (values, actions) => {
    const phoneSplitedPrefix = values.prefixnumber.split(/\s(.+)/)[0];
    const phoneSplitedNumber = values.prefixnumber.split(/\s(.+)/)[1];
    await addEmployee({
      ...values,
      phone: {
        prefix: phoneSplitedPrefix,
        number: phoneSplitedNumber.replace(/ /g, ''),
      },
      userType: values.userType.toLowerCase(),
    });
  };
  useEffect(() => {
    if (isSuccess) {
      resetForm();
    }
  }, [isSuccess]);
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
      firstName: '',
      lastName: '',
      email: '',
      prefixnumber: '',
      userType: '',
      timeClockPin: '',
      isServiceProvider: false,
      enableOnlineBooking: false,
      requireCreditCard: false,
      gender: '',
      birthday: '',
    },
    validationSchema: employeeSchema,
    onSubmit,
  });

  console.log('errors: ', errors);
  return (
    <form onSubmit={handleSubmit} autoComplete='off'>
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
          <Grid item>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              First name
            </Body2>
            <InputText
              size='small'
              placeholder={'Enter first name'}
              value={values.firstName}
              id='firstName'
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.firstName && touched.firstName && (
              <ErrorTitle>{errors.firstName}</ErrorTitle>
            )}
          </Grid>
          <Grid item>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Last name
            </Body2>
            <InputText
              size='small'
              placeholder='Enter last name'
              value={values.lastName}
              id='lastName'
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.lastName && touched.lastName && (
              <ErrorTitle>{errors.lastName}</ErrorTitle>
            )}
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Birthday
            </Body2>
            <StyledDatePicker
              value={dayjs(values.birthday)}
              id='birthday'
              onChange={(date) => {
                if (date && dayjs(date).isValid()) {
                  setFieldValue('birthday', dayjs(date).format('YYYY-MM-DD'));
                }
              }}
              onBlur={handleBlur}
            />
            {errors.birthday && touched.birthday && (
              <ErrorTitle>{errors.birthday}</ErrorTitle>
            )}
          </Grid>
          <Grid item>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              Email
            </Body2>
            <InputText
              size='small'
              placeholder='me@example.com'
              value={values.email}
              id='email'
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.email && touched.email && (
              <ErrorTitle>{errors.email}</ErrorTitle>
            )}
          </Grid>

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
            value={values.prefixnumber}
            id='prefixnumber'
            onChange={(value) => setFieldValue('prefixnumber', value)}
            onBlur={handleBlur}
          />
          {errors.prefixnumber && touched.prefixnumber && (
            <ErrorTitle>{errors.prefixnumber}</ErrorTitle>
          )}
          <Grid item>
            <Body2 mb={1} fontSize={14} sx={{ color: '#101010' }}>
              Category
            </Body2>
            <Select
              defaultValue=''
              fullWidth
              onChange={(value) => console.log('sdf')}
            >
              {[
                { value: 'Cat1', lable: 'Cat1' },
                { value: 'Cat4', lable: 'Cat4' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>

          <Grid item>
            <Body2 mb={1} fontSize={14} sx={{ color: '#101010' }}>
              User Type
            </Body2>
            <Select
              defaultValue='Normal'
              fullWidth
              onChange={(e) => {
                setFieldValue('userType', e.target.value);
              }}
            >
              {[
                { value: 'Normal', lable: 'Normal' },
                { value: 'Admin', lable: 'Admin' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>

          <InputText
            size='small'
            label='Time clock pin'
            value={values.timeClockPin}
            id='timeClockPin'
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.timeClockPin && touched.timeClockPin && (
            <ErrorTitle>{errors.timeClockPin}</ErrorTitle>
          )}
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={
              <Switch
                sx={{ mr: 2 }}
                size='medium'
                checked={values.isServiceProvider}
                onChange={() =>
                  setFieldValue('isServiceProvider', !values.isServiceProvider)
                }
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
                sx={{ mr: 2 }}
                size='medium'
                checked={values.enableOnlineBooking}
                onChange={() => {
                  setFieldValue(
                    'enableOnlineBooking',
                    !values.enableOnlineBooking
                  );
                }}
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
                sx={{ mr: 2 }}
                size='medium'
                checked={values.requireCreditCard}
                onChange={() => {
                  setFieldValue('requireCreditCard', !values.requireCreditCard);
                }}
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
          <Select
            fullWidth
            defaultValue='male'
            onChange={(e) => setFieldValue('gender', e.target.value)}
          >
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
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 2,
              pt: 2.5,
            }}
          >
            <Button
              variant='outlined'
              onClick={() => navigate(ROUTES.EMPLOYEES.main.href)}
            >
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 3 }}
              variant='contained'
              type='submit'
              disabled={isSubmitting}
            >
              Create
            </Button>
          </Box>
        </Box>
      </Box>
    </form>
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
