import { useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { styled } from '@mui/material';
import {
  useCreateVendor,
  useGetVendorDetails,
  useUpdateVendor,
} from 'apis/Vendor/VendorApi';
import { useFormik } from 'formik';
import { MuiTelInput } from 'mui-tel-input';
import { vendorSchema } from 'schemas';

import { Body2, Box, Button } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { BRANCH_ID } from '@flyksoft/helpers/constants';

export const AddProductVendor = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const { data: vendorDetails } = useGetVendorDetails(id, BRANCH_ID);

  const createVendor = useCreateVendor(BRANCH_ID);

  const updateVendor = useUpdateVendor(BRANCH_ID);

  const location = useLocation();
  const isEditMode = location?.pathname.includes('edit-vendor');

  const onSubmit = async (values, actions) => {
    if (isEditMode) {
      updateVendor.mutate({
        ...values,
        id: id,
      });
    } else {
      createVendor.mutate(values);
      actions.resetForm();
    }
  };

  useEffect(() => {
    if (vendorDetails) {
      // Set Formik values based on vendorDetails
      setValues({
        firstName: vendorDetails?.firstName,
        lastName: vendorDetails?.lastName,
        email: vendorDetails?.email,
        phone: vendorDetails?.phone,
        address: vendorDetails?.address,
        website: vendorDetails?.website,
        vatNumber: vendorDetails?.vatNumber,
      });
    }
  }, [vendorDetails]);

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
      email: '',
      phone: '',
      address: '',
      website: '',
      vatNumber: '',
    },
    validationSchema: vendorSchema,
    onSubmit,
  });
  return (
    <form onSubmit={handleSubmit} autoComplete='off'>
      <Grid
        container
        m={5}
        mr={25}
        p={2}
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: any) => theme.palette.background.paper,
          width: '600px',
        }}
        direction='column'
      >
        <Grid item>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: '20px',
            }}
            mb={2}
          >
            New Vendor
          </Body2>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={2}
            >
              First Name
            </Body2>
            <InputText
              size='small'
              placeholder='Enter first name'
              value={values.firstName}
              id='firstName'
              onChange={handleChange}
            />
            {errors.firstName && touched.firstName && (
              <ErrorTitle>{errors.firstName}</ErrorTitle>
            )}
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={2}
            >
              Last Name
            </Body2>
            <InputText
              size='small'
              placeholder='Enter last name'
              value={values.lastName}
              id='lastName'
              onChange={handleChange}
            />
            {errors.lastName && touched.lastName && (
              <ErrorTitle>{errors.lastName}</ErrorTitle>
            )}
          </Grid>{' '}
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={2}
            >
              Email
            </Body2>
            <InputText
              size='small'
              placeholder='Enter your email'
              value={values.email}
              id='email'
              onChange={handleChange}
            />
            {errors.email && touched.email && (
              <ErrorTitle>{errors.email}</ErrorTitle>
            )}
          </Grid>{' '}
          <Grid item mb={2}>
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
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={2}
            >
              Address
            </Body2>
            <InputText
              size='medium'
              rows={2}
              multiline
              placeholder='Enter your address'
              value={values.address}
              id='address'
              onChange={handleChange}
            />
            {errors.address && touched.address && (
              <ErrorTitle>{errors.address}</ErrorTitle>
            )}
          </Grid>{' '}
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={2}
            >
              Website (Optional)
            </Body2>
            <InputText size='small' placeholder='www.example.com' />
          </Grid>
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={2}
            >
              Vat No. (Optional)
            </Body2>
            <InputText
              size='small'
              placeholder='Enter the vat number'
              value={values.vatNumber}
              id='vatNumber'
              onChange={handleChange}
            />
            {errors.vatNumber && touched.vatNumber && (
              <ErrorTitle>{errors.vatNumber}</ErrorTitle>
            )}
          </Grid>
        </Grid>
        <Box
          mt={6}
          sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}
        >
          <Button variant='outlined' onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 4 }}
            variant='contained'
            // onClick={() => navigate(-1)}
            disabled={isSubmitting}
            type='submit'
          >
            {isEditMode ? 'Save' : 'Create'}
          </Button>
        </Box>
      </Grid>
    </form>
  );
};

const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
});
