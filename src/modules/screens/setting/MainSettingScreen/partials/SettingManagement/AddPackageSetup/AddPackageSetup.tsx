import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Select, styled } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useGetServicesQuery } from 'apis';
import { useGetBranches } from 'apis/settings/Business/branch';
import { useGetVatsQuery } from 'apis/Vat/vatApis';
import { useFormik } from 'formik';
import { packageSchema } from 'schemas';

import { Box, MenuItem } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

import { PackageSetupSideBar } from '../PackageSetupSideBar/PackageSetupSideBar';

import { TablePackage } from './partials/TablePackage/TablePackage';
interface IItem {
  quantity: number;
  services: string[];
  products: string[];
  price: number;
}

export const AddPackageSetup = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const [discountPayment, setDiscountPayment] = useState(false);
  const navigate = useNavigate();
  const { branches, isLoading } = useGetBranches();
  const { data: vats } = useGetVatsQuery();
  const { data: services } = useGetServicesQuery();
  console.log('services: ', services);
  const onSubmit = async (values, actions) => {};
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
      branch: '',
      vat: '',
      name: '',
      description: '',
      pointsReward: 0,
      expireMonths: 0,
      initialPayments: false,
      shareWithFreinds: false,
      autoRenew: false,
      showOnline: false,
      items: [],
    },
    validationSchema: packageSchema,
    onSubmit,
  });
  return (
    <Grid
      container
      sx={{
        border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
        borderRadius: (theme: any) => theme.spacing(4.5),
        boxShadow: (theme: any) => theme.shadows[11],
        backgroundColor: (theme: any) => theme.palette.grey[100],
        overflow: 'hidden',
        mr: { lg: 3, xs: 2 },
        ml: { lg: 3, xs: 2 },
        width: 'auto',
        justifyContent: {
          xs: 'center',
          lg: 'start',
        },
      }}
    >
      {matches && (
        <Grid item xl={2.5} lg={3} md={3}>
          <PackageSetupSideBar />
        </Grid>
      )}
      <Grid item xl={9.5} lg={8.5} md={9} sm={12} xs={12}>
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
              width: '800px',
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
                New Package
              </Body2>
            </Grid>
            <Grid item mb={2} mr={30}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                Package Name
              </Body2>
              <InputText
                size='small'
                placeholder='Enter the package name '
                value={values.name}
                id='name'
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.name && touched.name && (
                <ErrorTitle>{errors.name}</ErrorTitle>
              )}
            </Grid>
            <Grid item mb={2} mr={30}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                Branch
              </Body2>
              <Select
                defaultValue='Beautiful Minds Salon'
                fullWidth
                value={values.branch}
                onChange={(e) => setFieldValue('branch', e.target.value)}
              >
                {branches?.map((i) => (
                  <MenuItem value={i.id}>{i.name}</MenuItem>
                ))}
              </Select>
              {errors.branch && touched.branch && (
                <ErrorTitle>{errors.branch}</ErrorTitle>
              )}
            </Grid>
            <Grid item mb={2} mr={30}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                Vat
              </Body2>
              <Select
                defaultValue='5%'
                fullWidth
                value={values.vat}
                onChange={(e) => setFieldValue('vat', e.target.value)}
              >
                {vats?.results?.map((i) => (
                  <MenuItem value={i.id}>{i.amount}</MenuItem>
                ))}
              </Select>
              {errors.vat && touched.vat && (
                <ErrorTitle>{errors.vat}</ErrorTitle>
              )}
            </Grid>
            <Grid item mb={2} mr={30}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                Reward Points
              </Body2>
              <InputText
                size='small'
                placeholder='e.g. 20'
                value={values.pointsReward}
                id='pointsReward'
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.pointsReward && touched.pointsReward && (
                <ErrorTitle>{errors.pointsReward}</ErrorTitle>
              )}
            </Grid>
            <Grid item mb={2} mr={30}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                Description
              </Body2>
              <InputText
                size='small'
                value={values.description}
                id='description'
                onChange={handleChange}
                onBlur={handleBlur}
                multiline
                rows={3}
              />
              {errors.description && touched.description && (
                <ErrorTitle>{errors.description}</ErrorTitle>
              )}
            </Grid>
            <Grid item mb={2}>
              <TablePackage menueservices={services} />
            </Grid>
            <Grid item mb={2}>
              <Body2
                fontSize={14}
                fontWeight={500}
                sx={{
                  textAlign: 'end',
                }}
              >
                Total Price: AED 00.00 / month
              </Body2>
            </Grid>
            <Grid item mb={2} mr={30}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                Expire Date
              </Body2>
              <Select
                fullWidth
                value={values.expireMonths}
                onChange={(e) => setFieldValue('expireMonths', e.target.value)}
              >
                {[
                  { value: 1, lable: 'After 1 month' },
                  { value: 2, lable: 'After 2 month' },
                  { value: 3, lable: 'After 3 month' },
                  { value: 4, lable: 'After 4 month' },
                  { value: 5, lable: 'After 5 month' },
                  { value: 6, lable: 'After 6 month' },
                ].map((i) => (
                  <MenuItem value={i.value}>{i.lable}</MenuItem>
                ))}
              </Select>
              {errors.expireMonths && touched.expireMonths && (
                <ErrorTitle>{errors.expireMonths}</ErrorTitle>
              )}
            </Grid>
            <Grid item mb={2}>
              <FormControlLabel
                control={
                  <Switch
                    checked={values.initialPayments}
                    onChange={() =>
                      setFieldValue('initialPayments', !values.initialPayments)
                    }
                    name='Discount initial payments'
                  />
                }
                label='Discount initial payments'
              />
              {discountPayment ? (
                <Box ml={6} mt={2} mr={65}>
                  <Body2
                    sx={{
                      color: (theme: any) => theme.palette.text.primary,
                      fontWeight: 600,
                    }}
                    mb={2}
                  >
                    Discount
                  </Body2>
                  <InputText size='small' placeholder='e.g. 20' />
                </Box>
              ) : null}
            </Grid>
            <Grid item mb={2}>
              <FormControlLabel
                control={
                  <Switch
                    checked={values.showOnline}
                    onChange={() =>
                      setFieldValue('showOnline', !values.showOnline)
                    }
                    name='Show package online'
                  />
                }
                label='Show package online'
              />
            </Grid>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined'>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                type='submit'
              >
                Create
              </Button>
            </Box>
          </Grid>
        </form>
      </Grid>
    </Grid>
  );
};
const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
});
