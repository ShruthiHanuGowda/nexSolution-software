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
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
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
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
export const AddCustomerFormBox = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState<boolean>(false);
  const { id } = useParams();
  const isEditMode = location?.pathname.includes('edit');
  const { t } = useTranslation();

  const { data: customerDetail, isLoading } = useGetCustomerDetails(id!);
  const createCustomer = useCreateCustomer();
  const updateCustomerMutation = useUpdateCustomerMutation();

  const onSubmit = async (values, actions) => {
    setLoading(true);
    if (isEditMode) {
      updateCustomerMutation({
        ...values,
        id: customerDetail?.id,
        birthday: (values.day && values.month && values.year) ? (`${values.year}-${values.month}-${values.day}`) : null,
        phone: parsePhoneNumber(values.phone),
      }, {
        onSuccess() {
          setLoading(false);
        },
        onError() {
          setLoading(false);
        }
      });
    } else {
      createCustomer.mutate({
        ...values,
        birthday: (values.day && values.month && values.year) ? (`${values.year}-${values.month}-${values.day}`) : null,
        phone: parsePhoneNumber(values.phone),
      }, {
        onSuccess() {
          setLoading(false);
        },
        onError() {
          setLoading(false);
        }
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
      day: '' as (string | undefined),
      month: '' as (string | undefined),
      year: '' as (string | undefined),
      email: '' as (string | undefined),
      phone: '',
      gender: 'nonBinary' as (string | undefined),
      country: '',
      address: '' as (string | undefined),
      reminderByEmail: true,
      reminderBySms: false,
      reminderByWhatsapp: false,
      allowOnlineBooking: true,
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
        day: customerDetail?.birthday?.slice(8, 10),
        month: customerDetail?.birthday?.slice(5, 7),
        year: customerDetail?.birthday?.slice(0, 4),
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
          {t('Personal')}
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
            label={t('First Name')}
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
            label={t('Last Name')}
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
            {t('Date Of Birth')}
          </Body2>
          <Box sx={{ display: 'flex', gap: { lg: 2, xs: 1.3 } }}>
            <Box sx={{ flex: 1 }}>
              <InputText
                label={t('Day')}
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
                label={t('Month')}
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
                label={t('Year')}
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
            label={t('Email')}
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
            label={t('Phone Number')}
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
              {t('Gender')}
            </Typography>
            <Select
              fullWidth
              value={values.gender}
              id='gender'
              onChange={(e) => setFieldValue('gender', e.target.value)}
              onBlur={handleBlur}
            >
              {[
                { value: 'male', label: t('male') },
                { value: 'female', label: t('female') },
                { value: 'nonBinary', label: t('nonBinary') },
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
            {t('Address')}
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
              {t('Country')}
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
            label={t('Address')}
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
            {t('Appointment Notifications')}
          </Body2>
          <Body2
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.primary,
              pt: 2,
            }}
          >
            {t('Appointment Reminders by')}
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
              label={t('Email')}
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
              label={t('SMS')}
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
              label={t('whatsApp')}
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
            {t('Online Booking')}
          </Body2>
          <Body2
            sx={{
              fontWeight: 500,
              color: (theme) => theme.palette.text.primary,
              pt: 2,
            }}
          >
            {t('Online Booking')}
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
              label={t('Allow')}
              id='allowOnlineBooking'
            />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          <Button variant='outlined' onClick={() => navigate('/en/customer')}>
            {t('Cancel')}
          </Button>
          <Button
            loading={loading}
            sx={{ px: 3 }}
            variant='contained'
            disabled={isSubmitting}
            type='submit'
          >
            {isEditMode ? t('Save') : t('Create')}
          </Button>
        </Box>
      </Box>
    </form>
  );
};

const ErrorTitle = styled('p')({
  color: 'red',
});
