import { Box, Button, Grid } from '@mui/material';
import { useCreateCustomerShortCut } from 'apis/Customer/customerApi';
import { useFormik } from 'formik';
import { parsePhoneNumber } from 'helpers/phone';
import { MuiTelInput } from 'mui-tel-input';
import { useTranslation } from 'react-i18next';
import { customerShortcutSchema } from 'schemas';

import { Body2, InputText } from '@flyksoft/design/components';

const AddNewCustomer = ({ onClose }) => {
    const createCustomer = useCreateCustomerShortCut();
    const { t } = useTranslation();

    const formik = useFormik({
        initialValues: {
            firstName: '',
            lastName: '',
            // day: '',
            // month: '',
            // year: '',
            email: '',
            phone: '',
            // gender: '',
            // country: '',
            // address: '',
            // reminderByEmail: false,
            // reminderBySms: false,
            // reminderByWhatsapp: false,
            // allowOnlineBooking: false,
        },
        onSubmit: async (values) => {
            try {
                const response = await createCustomer.mutateAsync({
                    ...values,
                    phone: parsePhoneNumber(values.phone), // Ensure phone number is formatted properly
                });

                console.log('Customer created successfully:', response);
                // setAppointmentInfo({
                //   ...appointmentInfo,
                //   customer: newValue,
                // });
                onClose();
            } catch (error) {
                console.error(error);
            }
        },
        validationSchema: customerShortcutSchema,
    });

    console.log("createCustomer", createCustomer)
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                formik.handleSubmit(e);
            }}
            autoComplete='off'
        >
            <Box sx={{ p: 3, pt: 0 }}>
                <Grid item lg={12} mt={3}>
                    <Body2
                        mb={1}
                        fontSize={14}
                        fontWeight={500}
                        sx={{ color: '#808080' }}
                    >
                        {t('First Name')}
                    </Body2>
                    <InputText
                        name='firstName'
                        value={formik.values.firstName}
                        onChange={formik.handleChange}
                        size='small'
                        placeholder={t('Enter first name')}
                        error={!!formik.errors.firstName && !!formik.touched.firstName}
                        helperText={
                            formik.errors.firstName && formik.touched.firstName
                                ? formik.errors.firstName
                                : ''
                        }
                    />
                </Grid>
                <Grid item lg={12} mt={3}>
                    <Body2
                        mb={1}
                        fontSize={14}
                        fontWeight={500}
                        sx={{ color: '#808080' }}
                    >
                        {t('Last Name')}
                    </Body2>
                    <InputText
                        name='lastName'
                        value={formik.values.lastName}
                        onChange={formik.handleChange}
                        size='small'
                        placeholder={t('Enter last name')}
                        error={!!formik.errors.lastName && !!formik.touched.lastName}
                        helperText={
                            formik.errors.lastName && formik.touched.lastName
                                ? formik.errors.lastName
                                : ''
                        }
                    />
                </Grid>
                {/* <Grid item lg={12} mt={3}>
          <Body2
            mb={1}
            fontSize={14}
            fontWeight={500}
            sx={{ color: '#808080' }}
          >
            Gender
          </Body2>
          <Select
            name='gender'
            fullWidth
            value={formik.values.gender}
            onChange={formik.handleChange}
            error={!!formik.errors.gender && !!formik.touched.gender}
          >
            {[
              { value: 'male', label: 'male' },
              { value: 'female', label: 'female' },
              { value: 'nonBinary', label: 'nonBinary' },
            ].map((i) => (
              <MenuItem value={i.value}>{i.label}</MenuItem>
            ))}
          </Select>
          {formik.errors.gender && formik.touched.gender ? (
            <FormHelperText sx={{ color: '#D50000' }}>
              {formik.errors.gender}
            </FormHelperText>
          ) : null}
        </Grid> */}
                <Grid item lg={12} mt={3}>
                    <Body2
                        mb={1}
                        fontSize={14}
                        fontWeight={500}
                        sx={{ color: '#808080' }}
                    >
                        {t('Email')}
                    </Body2>
                    <InputText
                        name='email'
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        size='small'
                        placeholder={t('Enter email')}
                        error={!!formik.errors.email && !!formik.touched.email}
                        helperText={
                            formik.errors.email && formik.touched.email
                                ? formik.errors.email
                                : ''
                        }
                    />
                </Grid>
                <MuiTelInput
                    name='phone'
                    defaultCountry='AE'
                    sx={{
                        mt: 3,
                        lg: 12,
                        '& .MuiFormLabel-root': {
                            color: '#808080',
                        },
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
                    value={formik.values.phone}
                    onChange={(value) => formik.setFieldValue('phone', value)}
                    error={!!formik.errors.phone && !!formik.touched.phone}
                    helperText={
                        formik.errors.phone && formik.touched.phone
                            ? formik.errors.phone
                            : ''
                    }
                />
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 3 }}>
                    <Button variant='outlined' onClick={() => onClose()}>
                        {t('Cancel')}
                    </Button>
                    <Button sx={{ px: 3 }} variant='contained' type='submit'>
                        {t('Create')}
                    </Button>
                </Box>
            </Box>
        </form>
    );
};

export default AddNewCustomer;
