import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Button, Select, styled } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useGetCustomersQuery } from 'apis/Customer/customerApi';
import { useGetProducts } from 'apis/Product/ProductApi';
import { useGetServicesQuery } from 'apis/Service/serviceApis';
import { useCreateManualPackage } from 'apis/settings/PackageSetup/PackageSetup';
import { useGetVatsQuery } from 'apis/Vat/vatApis';
import { useFormik } from 'formik';
import { manualPackageSchema } from 'schemas';
import { CustomerResponse } from 'types/Customer/customer';
import { GroupMember } from 'types/PackageSetup/GroupMember';

import { Box, MenuItem } from '@flyksoft/design/components';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  FormControlLabel,
  Grid,
  ListItemText,
  Switch,
} from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { ROUTES } from '@flyksoft/routes/router';

import { TablePackage } from '../AddPackageSetup/partials';
import { PackageSetupSideBar } from '../PackageSetupSideBar/PackageSetupSideBar';
export const AddManualPackage = () => {
  const { t } = useTranslation();
  const matches = useMediaQuery('(min-width:900px)');
  const navigate = useNavigate();
  const { data: customers, isLoading, isError } = useGetCustomersQuery('');
  const { data: menueServices, isLoading: getServicesLoading } =
    useGetServicesQuery('');
  const { data: menueProducts, isLoading: loadingProduct } = useGetProducts(
    '',
    '',
    'category',
    ''
  );
  const [groupMembers, setGroupMembers] = useState<GroupMember[]>([]);

  const { data: vats } = useGetVatsQuery();

  const {
    handleCreateManualPackage,
    isLoading: createManualPackageLoading,
    isSuccess: successManualPackage,
  } = useCreateManualPackage();
  useEffect(() => {
    const items = groupMembers.map((service) => {
      return {
        quantity: service.qty,
        price: service.groupPrice,
        services: service.serviceGroups.map((srvGroup) => srvGroup.id),
        products: service.productGroups.map((prdGroup) => prdGroup.id),
      };
    });
    setFieldValue('items', items);
  }, [groupMembers]);

  const onSubmit = async (values, actions) => {
    await handleCreateManualPackage(values);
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
    resetForm,
  } = useFormik({
    initialValues: {
      branch: '',
      vat: '',
      name: '',
      description: '',
      pointsReward: 0,
      autoRenew: false,
      customer: '',
      expireMonths: 1,
      initialPayments: {
        isActive: false,
        discount: 0,
      },
      showOnline: false,
      items: [],
    },
    validationSchema: manualPackageSchema,
    onSubmit,
  });
  const totalPrice = () => {
    let total = 0;
    groupMembers?.map((grp) => {
      total += parseInt(grp?.groupPrice);
    });
    return total;
  };

  useEffect(() => {
    if (successManualPackage) {
      resetForm();
      setGroupMembers([]);
      navigate(ROUTES.SETTING_PACKAGE_LIST.main.href);
    }
  }, [successManualPackage]);

  return (
    <form onSubmit={handleSubmit} autoComplete='off'>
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
                {t('New Manual Package')}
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
                {t('Package Name')}
              </Body2>
              <InputText
                size='small'
                placeholder={t('Enter the package name')}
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
                {t('Customer')}
              </Body2>
              <Select
                onChange={(value) => {
                  setFieldValue('customer', value.target.value);
                }}
                fullWidth
              >
                {customers?.results?.map((customer: CustomerResponse) => (
                  <MenuItem mt={2} value={customer.id}>
                    <Box
                      pt={2}
                      sx={{ display: 'flex', flexDirection: 'column' }}
                    >
                      <ListItemText primary={customer.name} />
                      <Body1 pt={1}>{customer.phone}</Body1>
                    </Box>
                  </MenuItem>
                ))}
              </Select>
              {errors.customer && touched.customer && (
                <ErrorTitle>{errors.customer}</ErrorTitle>
              )}
            </Grid>
            <Grid item mb={2} mr={30}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
              >
                {t('Vat')}
              </Body2>
              <Select
                fullWidth
                id='vat'
                onBlur={handleBlur}
                value={
                  vats?.results.find((vat) => vat.id === values.vat)?.amount ||
                  t('Select an option')
                }
                onChange={(e) => {
                  const selectedVatAmount = e.target.value;
                  const selectedVat = vats?.results?.find(
                    (vat) => vat.amount === selectedVatAmount
                  );
                  setFieldValue('vat', selectedVat?.id as string);
                }}
              >
                {vats?.results?.map((vat) => (
                  <MenuItem key={vat.id} value={vat.amount}>
                    {vat.amount}
                  </MenuItem>
                ))}
              </Select>
              {errors.vat && touched.vat && (
                <ErrorTitle>{errors.vat}</ErrorTitle>
              )}
            </Grid>
            <Grid item mb={2}>
              <TablePackage
                menueservices={menueServices || []}
                menueproducts={menueProducts || []}
                groupMembers={groupMembers}
                setGroupMembers={setGroupMembers}
              />
            </Grid>
            <Grid item mb={2}>
              <Body2
                fontSize={14}
                fontWeight={500}
                sx={{
                  textAlign: 'end',
                }}
              >
                {t('Total Price')}: {t('AED')} {totalPrice()} / {t('month')}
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
                {t('Expire Date')}
              </Body2>
              <Select
                onChange={(value) => {
                  setFieldValue('expireMonths', value.target.value);
                }}
                fullWidth
              >
                {[
                  { value: 1, lable: t('After 1 month') },
                  { value: 2, lable: t('After 2 month') },
                  { value: 3, lable: t('After 3 month') },
                  { value: 4, lable: t('After 4 month') },
                  { value: 5, lable: t('After 5 month') },
                  { value: 6, lable: t('After 6 month') },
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
                    checked={values.autoRenew}
                    onChange={() =>
                      setFieldValue('autoRenew', !values.autoRenew)
                    }
                    name='Auto Renew'
                  />
                }
                label={t('Auto Renew')}
              />
            </Grid>
            <Grid item mb={2}>
              <FormControlLabel
                control={
                  <Switch
                    checked={values.initialPayments.isActive}
                    onChange={() =>
                      setFieldValue('initialPayments', {
                        ...values.initialPayments,
                        isActive: !values.initialPayments.isActive,
                      })
                    }
                    name='Discount initial payments'
                  />
                }
                label={t('Discount initial payments')}
              />
              {values.initialPayments.isActive ? (
                <Box ml={6} mt={2} mr={65}>
                  <Body2
                    sx={{
                      color: (theme: any) => theme.palette.text.primary,
                      fontWeight: 600,
                    }}
                    mb={2}
                  >
                    {t('Discount')}
                  </Body2>
                  <InputText
                    size='small'
                    placeholder='e.g. 20'
                    value={values.initialPayments.discount}
                    id='discount'
                    type='number'
                    onChange={(e) =>
                      setFieldValue('initialPayments', {
                        discount: parseInt(e.target.value),
                        isActive: values.initialPayments.isActive,
                      })
                    }
                    onBlur={handleBlur}
                  />
                </Box>
              ) : null}
            </Grid>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined'>{t('Cancel')}</Button>
              <Button
                sx={{ px: 4 }}
                variant='contained'
                type='submit'
                disabled={createManualPackageLoading}
              >
                {t('Create')}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </form>
  );
};
const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
});
