import { useTheme } from '@mui/system';
import { useBusinessDetails } from 'apis/settings/Business/business';
import { useFormik } from 'formik';
import { countries } from 'helpers/countries';
import { FunctionComponent, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { businessDetailsSchema } from 'schemas';
import { TBusinessDetails } from 'types/business';

import {
  Button,
  InputText,
  MenuItem,
  Select,
} from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { Autocomplete, TextField } from '@mui/material';
import { currencies } from 'helpers/currencies';

interface Props {
  setEditMode: (value: boolean) => void;
}


export const EditBusinessDetails: FunctionComponent<Props> = ({
  setEditMode,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const {
    businessDetails,
    changeBusinessDetails,
    changeBusinessDetailsLoading,
  } = useBusinessDetails();

  const formik = useFormik<TBusinessDetails>({
    initialValues: businessDetails || {
      id: '',
      name: '',
      email: '',
      website: '',
      country: countries[1].label,
      currencyType: countries[1].currency,
    },
    onSubmit: async (values) => {
      await changeBusinessDetails(values);
      setEditMode(false);
    },
    validationSchema: businessDetailsSchema,
  });

  useEffect(() => {
    formik.resetForm({ values: businessDetails });
  }, [businessDetails]);

  return (
    <Grid
      component='form'
      onSubmit={formik.handleSubmit}
      container
      p={2}
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        border: (theme) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme) => theme.palette.background.paper,
        width: '550px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
      mb={20}
    >
      <Grid item lg={8}>
        <Grid item justifyContent='space-between' alignItems='center'>
          <Body2 fontWeight={600} fontSize={20}>
            {t('Details')}
          </Body2>
        </Grid>
        <Grid item mt={3}>
          <Body2
            sx={{
              color: (theme) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            {t('Name')}
          </Body2>
          <InputText
            disabled={changeBusinessDetailsLoading}
            name='name'
            value={formik.values.name}
            onChange={formik.handleChange}
            size='small'
            placeholder='Flyksoft'
            error={!!formik.errors.name && !!formik.touched.name}
            helperText={
              formik.errors.name && formik.touched.name ? formik.errors.name : ''
            }
            required
          />
        </Grid>
        <Grid item mt={3}>
          <Body2
            sx={{
              color: (theme) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            {t('Business Email')}
          </Body2>
          <InputText
            disabled={changeBusinessDetailsLoading}
            name='email'
            type='email'
            value={formik.values.email}
            onChange={formik.handleChange}
            size='small'
            placeholder={t('Email')}
            error={!!formik.errors.email && !!formik.touched.email}
            helperText={
              formik.errors.email && formik.touched.email
                ? formik.errors.email
                : ''
            }
            required
          />
        </Grid>
        <Grid item mt={3}>
          <Body2
            sx={{
              color: (theme) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            {t('Website')}
          </Body2>
          <InputText
            disabled={changeBusinessDetailsLoading}
            name='website'
            value={formik.values.website}
            onChange={formik.handleChange}
            size='small'
            placeholder='www.test.com'
            error={!!formik.errors.website && !!formik.touched.website}
            helperText={
              formik.errors.website && formik.touched.website
                ? formik.errors.website
                : ''
            }
          />
        </Grid>
        <Grid item mt={3}>
          <Body2
            sx={{
              color: (theme) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            {t('Country')}
          </Body2>
          <Select
            required
            name='country'
            value={formik.values.country}
            disabled={changeBusinessDetailsLoading}
            inputProps={{
              onChange: formik.handleChange,
            }}
            fullWidth

          >
            {countries.map((i) => (
              <MenuItem key={i.label} value={i.label}>{i.label}</MenuItem>
            ))}
          </Select>
        </Grid>
        <Grid item mt={3}>
          <Body2
            sx={{
              color: (theme) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            {t('Currency')}
          </Body2>
          <Autocomplete
            options={currencies}
            value={formik.values.currencyType}
            onChange={(_, newValue) => {
              formik.setFieldValue('currencyType', newValue);
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                name="currencyType"
                error={!!formik.errors.currencyType && !!formik.touched.currencyType}
                helperText={formik.touched.currencyType && formik.errors.currencyType}
              />
            )}
            disabled={changeBusinessDetailsLoading}
            fullWidth
          />
        </Grid>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
          <Button
            disabled={changeBusinessDetailsLoading}
            variant='outlined'
            onClick={() => setEditMode(false)}
          >
            {t('Cancel')}
          </Button>
          <Button
            loading={changeBusinessDetailsLoading}
            disabled={!formik.dirty}
            type='submit'
            sx={{ px: 4 }}
            variant='contained'
          >
            {t('Save')}
          </Button>
        </Box>
      </Grid>
    </Grid>
  );
};
