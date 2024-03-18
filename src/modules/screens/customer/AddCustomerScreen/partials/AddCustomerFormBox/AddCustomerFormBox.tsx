import { useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Select, styled } from '@mui/material';
import {
  useCreateCustomer,
  useGetCustomerDetails,
  useUpdateCustomerMutation,
} from 'apis/Customer/customerApi';
import { useFormik } from 'formik';
import { countries } from 'helpers/countries';
import { parsePhoneNumber, stringifyPhoneNumber } from 'helpers/phone';
import { MuiTelInput } from 'mui-tel-input';
import { useRecoilState } from 'recoil';
import { customerSchema } from 'schemas';

import {
  Body2,
  Box,
  Button,
  FormControlLabel,
  InputText,
  MenuItem,
  Switch,
  Typography,
} from '@flyksoft/design';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { headerTitleAtom } from '@flyksoft/system/store/atoms/global/headerTitle.atom';
export const AddCustomerFormBox = () => {
  const [, setHeaderTitle] = useRecoilState(headerTitleAtom);
  const location = useLocation();
  const navigate = useNavigate();

  const { id } = useParams();
  const isEditMode = location?.pathname.includes('edit');
  useEffect(() => {
    setHeaderTitle({
      title: 'Customer',
      subTitle: 'add customer',
      describe: '',
    });
  }, []);
  const { data: customerDetail, isLoading } = useGetCustomerDetails(
    id!,
    BRANCH_ID
  );
  const createCustomer = useCreateCustomer(BRANCH_ID);
  const updateCustomerMutation = useUpdateCustomerMutation(BRANCH_ID);

  const onSubmit = async (values, actions) => {
    if (isEditMode) {
      updateCustomerMutation({
        ...values,
        id: customerDetail?.id,
        birthday: values.day + values.month + values.year,
        phone: parsePhoneNumber(values.phone),
      });
    } else {
      createCustomer.mutate({
        ...values,
        birthday: values.day + values.month + values.year,
        phone: parsePhoneNumber(values.phone),
      });
      actions.resetForm();
    }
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
  } = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      day: '',
      month: '',
      year: '',
      email: '',
      phone: '',
      gender: '',
      country: '',
      address: '',
      reminderByEmail: false,
      reminderBySms: false,
      reminderByWhatsapp: false,
      allowOnlineBooking: false,
    },
    validationSchema: customerSchema,
    onSubmit,
  });

  useEffect(() => {
    if (customerDetail) {
      // Set Formik values based on customerDetail
      setValues({
        firstName: customerDetail?.firstName,
        lastName: customerDetail?.lastName,
        day: customerDetail?.birthday?.slice(0, 2),
        month: customerDetail?.birthday?.slice(2, 4),
        year: customerDetail?.birthday?.slice(4),
        email: customerDetail?.email,
        phone: stringifyPhoneNumber(customerDetail?.phone),
        gender: customerDetail?.gender,
        country: customerDetail?.country,
        address: customerDetail?.address,
        reminderByEmail: customerDetail?.reminderByEmail,
        reminderBySms: customerDetail?.reminderBySms,
        reminderByWhatsapp: customerDetail?.reminderByWhatsapp,
        allowOnlineBooking: customerDetail?.allowOnlineBooking,
      });
    }
  }, [customerDetail, id, isEditMode]);

  if (isEditMode && isLoading) {
    return <Loading />;
  }
  return (
    <form onSubmit={handleSubmit} autoComplete='off'>
      <Box
        sx={{
          borderRadius: (theme) => theme.spacing(2.5),
          boxShadow: (theme) => theme.shadows[11],
          backgroundColor: (theme) => theme.palette.grey[100],
          border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
          py: { lg: 3.5, xs: 2 },
          px: { lg: 5, xs: 2 },
          my: 3,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Body2
          sx={{
            fontWeight: 400,
            color: (theme) => theme.palette.text.secondary,
          }}
        >
          Personal
        </Body2>
        <Box
          sx={{
            display: 'grid',
            gap: { lg: 1, xs: 2 },
            width: { lg: '50%', xs: '100%' },
            pt: { lg: 2, xs: 1 },
          }}
        >
          <InputText
            lableStart
            label='First Name'
            size='small'
            value={values.firstName}
            id='firstName'
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.firstName && touched.firstName && (
            <ErrorTitle>{errors.firstName}</ErrorTitle>
          )}
          <InputText
            lableStart
            label='Last Name'
            size='small'
            value={values.lastName}
            id='lastName'
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.lastName && touched.lastName && (
            <ErrorTitle>{errors.lastName}</ErrorTitle>
          )}

          <Body2 sx={{ color: (theme) => theme.palette.text.primary }}>
            Date Of Birth
          </Body2>
          <Box sx={{ display: 'flex', gap: { lg: 2, xs: 1.3 } }}>
            <Box sx={{ flex: 1 }}>
              <InputText
                lableStart
                label='Day'
                size='small'
                value={values.day}
                id='day'
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.day && touched.day && (
                <ErrorTitle>{errors.day}</ErrorTitle>
              )}
            </Box>
            <Box sx={{ flex: 1 }}>
              <InputText
                lableStart
                label='Month'
                size='small'
                value={values.month}
                id='month'
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.month && touched.month && (
                <ErrorTitle>{errors.month}</ErrorTitle>
              )}
            </Box>
            <Box sx={{ flex: 1 }}>
              <InputText
                lableStart
                label='Year'
                size='small'
                value={values.year}
                id='year'
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.year && touched.year && (
                <ErrorTitle>{errors.year}</ErrorTitle>
              )}
            </Box>
          </Box>
          <InputText
            type='email'
            label='Email'
            size='small'
            value={values.email}
            id='email'
            onChange={handleChange}
            onBlur={handleBlur}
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
            value={values.phone}
            id='phone'
            onChange={(value) => setFieldValue('phone', value)}
            onBlur={handleBlur}
          />
          {errors.phone && touched.phone && (
            <ErrorTitle>{errors.phone}</ErrorTitle>
          )}
          <Box
            sx={{
              '& label': {
                color: (theme) => theme.palette.text.primary,
              },
            }}
          >
            <Typography
              sx={{
                fontSize: '14px',
                color: '#101010',
                fontWeight: '500',
                mb: 1,
              }}
            >
              Gender
            </Typography>
            <Select
              fullWidth
              value={values.gender}
              id='gender'
              onChange={(e) => setFieldValue('gender', e.target.value)}
              onBlur={handleBlur}
            >
              {[
                { value: 'male', label: 'male' },
                { value: 'female', label: 'female' },
                { value: 'nonBinary', label: 'nonBinary' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.label}</MenuItem>
              ))}
            </Select>
            {errors.gender && touched.gender && (
              <ErrorTitle>{errors.gender}</ErrorTitle>
            )}
          </Box>

          <Body2
            sx={{
              fontWeight: 400,
              color: (theme) => theme.palette.text.secondary,
              pt: 2,
            }}
          >
            Address
          </Body2>
          <Box
            sx={{
              '& label': {
                color: (theme) => theme.palette.text.primary,
              },
            }}
          >
            <Typography
              sx={{
                fontSize: '14px',
                color: '#101010',
                fontWeight: '500',
                mb: 1,
              }}
            >
              Country
            </Typography>
            <Select
              fullWidth
              value={values.country}
              id='country'
              onChange={(e) => {
                setFieldValue('country', e.target.value);
              }}
              onBlur={handleBlur}
            >
              {countries.map((i) => (
                <MenuItem value={i.code}>{i.label}</MenuItem>
              ))}
            </Select>
            {errors.country && touched.country && (
              <ErrorTitle>{errors.country}</ErrorTitle>
            )}
          </Box>
          <InputText
            label='address'
            size='small'
            value={values.address}
            id='address'
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <Body2
            sx={{
              fontWeight: 400,
              color: (theme) => theme.palette.text.secondary,
              pt: 1,
            }}
          >
            Appointment Notifications
          </Body2>
          <Body2
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.primary,
              pt: 2,
            }}
          >
            Appointment Reminders by
          </Body2>
          <Box sx={{ display: 'grid' }}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              control={
                <Switch
                  size='medium'
                  checked={values.reminderByEmail}
                  onChange={() =>
                    setFieldValue('reminderByEmail', !values.reminderByEmail)
                  }
                />
              }
              label='Email'
            />
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              control={
                <Switch
                  size='medium'
                  checked={values.reminderBySms}
                  onChange={() =>
                    setFieldValue('reminderBySms', !values.reminderBySms)
                  }
                />
              }
              label='SMS'
              id='reminderBySms'
            />
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              control={
                <Switch
                  size='medium'
                  checked={values.reminderByWhatsapp}
                  onChange={() =>
                    setFieldValue(
                      'reminderByWhatsapp',
                      !values.reminderByWhatsapp
                    )
                  }
                />
              }
              label='whatsApp'
              id='reminderByWhatsapp'
            />
          </Box>

          <Body2
            sx={{
              fontWeight: 400,
              color: (theme) => theme.palette.text.secondary,
              pt: 1,
            }}
          >
            Online Booking
          </Body2>
          <Body2
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.primary,
              pt: 2,
            }}
          >
            Online Booking
          </Body2>
          <Box sx={{ display: 'grid' }}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              control={
                <Switch
                  size='medium'
                  checked={values.allowOnlineBooking}
                  onChange={() =>
                    setFieldValue(
                      'allowOnlineBooking',
                      !values.allowOnlineBooking
                    )
                  }
                />
              }
              label='Allow'
              id='allowOnlineBooking'
            />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          <Button variant='outlined' onClick={() => navigate('/en/customer')}>
            Cancel
          </Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 3 }}
            variant='contained'
            disabled={isSubmitting}
            type='submit'
          >
            {isEditMode ? 'Save' : 'Create'}
          </Button>
        </Box>
      </Box>
    </form>
  );
};

const ErrorTitle = styled('p')({
  color: 'red',
});
