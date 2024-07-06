import { useTranslation } from 'react-i18next';
import { styled } from '@mui/material';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

export const NewAddressForm = ({ values, setFieldValue, touched, errors }) => {
  const { t } = useTranslation();
  return (
    <>
      <Grid item mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          {t('Name')}
        </Body2>
        <InputText
          value={values.recipientName}
          onChange={(e) => setFieldValue('recipientName', e.target.value)}
          size='small'
          placeholder='Enter name'
        />
        {errors.recipientName && touched.recipientName && (
          <ErrorTitle>{errors.recipientName}</ErrorTitle>
        )}
      </Grid>
      <Grid item mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          {t('Address')}
        </Body2>
        <InputText
          value={values.recipientAddress}
          onChange={(e) => setFieldValue('recipientAddress', e.target.value)}
          size='medium'
          placeholder='Enter address'
        />
        {errors.recipientAddress && touched.recipientAddress && (
          <ErrorTitle>{errors.recipientAddress}</ErrorTitle>
        )}
      </Grid>
      <Grid item mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          {t('Email')}
        </Body2>
        <InputText
          value={values.recipientEmail}
          onChange={(e) => setFieldValue('recipientEmail', e.target.value)}
          size='small'
          placeholder='Enter the email'
        />
        {errors.recipientEmail && touched.recipientEmail && (
          <ErrorTitle>{errors.recipientEmail}</ErrorTitle>
        )}
      </Grid>
      <Grid item mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          {t('Phone Number')}
        </Body2>
        <InputText
          value={values.recipientPhone}
          onChange={(e) => setFieldValue('recipientPhone', e.target.value)}
          size='small'
          placeholder='Enter the phone number'
        />
        {errors.recipientPhone && touched.recipientPhone && (
          <ErrorTitle>{errors.recipientPhone}</ErrorTitle>
        )}
      </Grid>
    </>
  );
};

const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
});
