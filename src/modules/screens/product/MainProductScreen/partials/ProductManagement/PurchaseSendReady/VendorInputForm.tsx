import { Grid, styled } from '@mui/material';

import { Body2, InputText } from '@flyksoft/design/components';

const VendorInputForm = ({ values, errors, touched, setFieldValue }) => {
  return (
    <>
      {' '}
      <Grid item lg={12} mt={3}>
        <Body2 mb={1} fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          Vendor
        </Body2>
        <InputText
          value={values.vendorName}
          onChange={(e) => setFieldValue('vendorName', e.target.value)}
          size='small'
          placeholder='Enter first name'
        />
        {errors.vendorName && touched.vendorName && (
          <ErrorTitle>{errors.vendorName}</ErrorTitle>
        )}
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2 mb={1} fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          Address
        </Body2>
        <InputText
          value={values.vendorAddress}
          onChange={(e) => setFieldValue('vendorAddress', e.target.value)}
          size='small'
          placeholder='Enter Address'
        />
        {errors.vendorAddress && touched.vendorAddress && (
          <ErrorTitle>{errors.vendorAddress}</ErrorTitle>
        )}
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2 mb={1} fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          Email
        </Body2>
        <InputText
          value={values.vendorEmail}
          onChange={(e) => setFieldValue('vendorEmail', e.target.value)}
          size='small'
          placeholder='Enter Email'
        />
        {errors.vendorEmail && touched.vendorEmail && (
          <ErrorTitle>{errors.vendorEmail}</ErrorTitle>
        )}
      </Grid>
      <Grid item lg={12} mt={3}>
        <Body2 mb={1} fontSize={16} fontWeight={600} sx={{ color: '#808080' }}>
          Phone Number
        </Body2>
        <InputText
          value={values.vendorPhone}
          onChange={(e) => setFieldValue('vendorPhone', e.target.value)}
          size='small'
          placeholder='Enter Phone Number'
        />
        {errors.vendorPhone && touched.vendorPhone && (
          <ErrorTitle>{errors.vendorPhone}</ErrorTitle>
        )}
      </Grid>
    </>
  );
};

export default VendorInputForm;

const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
});
