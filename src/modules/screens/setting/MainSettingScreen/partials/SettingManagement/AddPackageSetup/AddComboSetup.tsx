import { Autocomplete, Button, Checkbox, Grid, ListItemText, ListSubheader, Select, styled, Typography } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useGetBranches } from 'apis/settings/Business/branch';
import { useCreateCombo, useGetComboDetail, useUpdateCombo } from 'apis/settings/combo/comboApis';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { comboSchema } from 'schemas';

import {
  Body2,
  Box,
  InputText,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { MenuItem } from '@flyksoft/design/components';
import { TrashSvg } from '@flyksoft/icons/svg';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';

import { useGetServicesQuery } from 'apis/Service/serviceApis';
import { PackageSetupSideBar } from '../PackageSetupSideBar/PackageSetupSideBar';

interface IAddComboSetup {
  edit: boolean;
}

import React, { useCallback, useMemo } from 'react';


export const AddComboSetup: React.FC<IAddComboSetup> = (props) => {
  const [serviceQuery, setServiceQuery] = useState(' ');
  const [services, setServices] = useState([]);
  const [showAutocomplete, setShowAutocomplete] = useState(false);

  const { data: searchService } = useGetServicesQuery(serviceQuery);
  const location = useLocation();

  const isInEditMode = location.pathname.includes('/edit');

  const serviceList =
    searchService?.results?.flatMap((item) =>
      item.services.map((service) => ({
        category: item.name,
        serviceName: service.name,
        service: service.id,
        servicePrice: service.price,
      }))
    ) || [];

  const matches = useMediaQuery('(min-width:900px)');
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const createCombo = useCreateCombo();
  const updatedCombo = useUpdateCombo();

  const { branches, isLoading } = useGetBranches();
  const { data: packageDetail, isLoading: combodetailLoading } = useGetComboDetail(id);

  const onSubmit = async (values, actions) => {
    if (isInEditMode) {
      await updatedCombo.mutate({ ...values, id: packageDetail?.id, services: discountedServices });
    } else {
      await createCombo.mutate(values);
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
    resetForm,
  } = useFormik({
    initialValues: {
      name: '',
      branches: [],
      rewardPoints: 0,
      services: [],
      discount: 0,
      discountType: '',
      customPrice: 0,
    },
    validationSchema: comboSchema,
    onSubmit,
  });

  const calculateDiscountedPrices = useCallback((services, discountType, discount, customPrice) => {
    const originalTotal = services.reduce((total, service) => total + service.price, 0);

    switch (discountType) {
      case 'percent':
        return discount > 0 ? services.map(service => ({
          ...service,
          servicePrice: service.price * (1 - discount / 100)
        })) : services;
      case 'custom':
        return customPrice < originalTotal ? services.map(service => ({
          ...service,
          servicePrice: service.price * (customPrice / originalTotal)
        })) : services;
      case 'free':
        return services.map(service => ({ ...service, servicePrice: 0 }));
      case 'service':
      default:
        return services.map(service => ({ ...service, servicePrice: service.price }));
    }
  }, []);

  const discountedServices = useMemo(() =>
    calculateDiscountedPrices(services, values.discountType, values.discount, values.customPrice),
    [services, values.discountType, values.discount, values.customPrice, calculateDiscountedPrices]
  );

  const discountedTotalPrice = useMemo(() =>
    discountedServices.reduce((total, service) => total + service.servicePrice, 0),
    [discountedServices]
  );

  const shouldShowDiscount = useCallback((discountType, discount, customPrice, originalTotal) => {
    return (discountType === 'percent' && discount > 0) ||
      (discountType === 'custom' && customPrice < originalTotal) ||
      discountType === 'free';
  }, []);

  // Update discount percentage when custom price changes
  useEffect(() => {
    if (values.discountType === 'custom') {
      const originalTotal = services.reduce((total, service) => total + service.price, 0);
      const discountPercentage = ((originalTotal - values.customPrice) / originalTotal) * 100;
      setFieldValue('discount', discountPercentage > 0 ? discountPercentage?.toFixed(2) : 0);
    }
  }, [values.discountType, values.customPrice, services, setFieldValue]);

  // Update services when discount changes
  useEffect(() => {
    setFieldValue('services', discountedServices);
  }, [discountedServices, setFieldValue]);

  useEffect(() => {
    if (packageDetail) {
      const totalOriginalPrice = packageDetail.services.reduce((total, service) => total + service.price, 0);
      let customPrice = totalOriginalPrice;



      if (packageDetail.discountType === 'custom') {
        customPrice = packageDetail.customPrice || totalOriginalPrice * (1 - packageDetail.discount / 100);
      } else if (packageDetail.discountType === 'percent') {
        customPrice = totalOriginalPrice * (1 - packageDetail.discount / 100);
      }
      // Format customPrice to 2 decimal places
      customPrice = parseFloat(customPrice.toFixed(2));

      setValues({
        name: packageDetail?.name,
        branches: packageDetail?.branches?.map((branch) => branch.id),
        rewardPoints: packageDetail?.rewardPoints,
        services: packageDetail?.services,
        discount: packageDetail?.discount,
        discountType: packageDetail?.discountType,
        customPrice: customPrice,
      });
      setServices(packageDetail?.services);
    }
  }, [packageDetail]);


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
                {props.edit ? t('Edit Combo') : t('New Combo')}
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
                {t('Combo Name')}
              </Body2>
              <InputText
                size='small'
                placeholder={t('Enter the Combo name')}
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
                {t('Branch')}
              </Body2>
              <Select
                id='branches'
                multiple
                onBlur={handleBlur}
                value={values.branches || []}
                onChange={(e) => {
                  setFieldValue('branches', e.target.value);
                }}
                renderValue={(selected) =>
                  branches
                    ? branches
                      .filter((branch) => selected.includes(branch?.id))
                      .map((branch) => branch.name)
                      .join(', ')
                    : ''
                }
                fullWidth
              >
                {branches?.map((cat: { name: string; id: string }) => (
                  <MenuItem key={cat.id} value={cat.id}>
                    <Checkbox
                      checked={values?.branches?.indexOf(cat.id) > -1}
                    />
                    <ListItemText primary={cat.name} />
                  </MenuItem>
                ))}
              </Select>
              {errors.branches && touched.branches && (
                <ErrorTitle>{errors.branches as any}</ErrorTitle>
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
                {t('Reward Points')}
              </Body2>
              <InputText
                size='small'
                placeholder='e.g. 20'
                value={values.rewardPoints}
                id='rewardPoints'
                type='number'
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.rewardPoints && touched.rewardPoints && (
                <ErrorTitle>{errors.rewardPoints}</ErrorTitle>
              )}
            </Grid>
            <Grid item mb={2}>
              <TableContainer component={Paper}>
                <Table aria-label='simple table'>
                  <TableHead
                    sx={{
                      '& th': {
                        fontSize: '14px',
                        fontWeight: 600,
                        color: (theme) => theme.palette.text.primary,
                      },
                      width: '100%',
                    }}
                  >
                    <TableRow>
                      <TableCell>{t('Combo Group')}</TableCell>
                      <TableCell>&nbsp;</TableCell>
                      <TableCell>&nbsp;</TableCell>
                      <TableCell>{t('Price')}</TableCell>
                      <TableCell></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody
                    sx={{
                      backgroundColor: (theme) => theme.palette.grey[100],
                      '& tr': {
                        '& td': {
                          fontSize: '13px',
                        },
                      },
                      '& th': {
                        fontSize: '16px',
                        fontWeight: '500',
                        color: (theme) => theme.palette.common.black,
                      },
                      borderRadius: '0',
                      '& tr:nth-of-type(odd)': {
                        backgroundColor: (theme) => theme.palette.common.white,
                      },
                    }}
                  >
                    {discountedServices.map((item) => {
                      const originalTotal = services.reduce((total, service) => total + service.price, 0);
                      const showDiscount = shouldShowDiscount(values.discountType, values.discount, values.customPrice, originalTotal);

                      return (
                        <TableRow sx={{ cursor: 'pointer' }} key={item.id}>
                          <TableCell scope='row'>{item?.serviceName}</TableCell>
                          <TableCell></TableCell>
                          <TableCell></TableCell>
                          <TableCell>
                            <Body2 fontSize={14} fontWeight={500}>
                              {showDiscount ? (
                                <>
                                  <span style={{ textDecoration: 'line-through', marginRight: '8px' }}>
                                    {t('AED')} {item?.price?.toFixed(2)}
                                  </span>
                                  {t('AED')} {item?.servicePrice?.toFixed(2)}
                                </>
                              ) : (
                                <>{t('AED')} {item?.price?.toFixed(2)}</>
                              )}
                            </Body2>
                          </TableCell>
                          <TableCell>
                            <TrashSvg
                              style={{ width: 18, height: 18 }}
                              onClick={() => {
                                const newServices = services.filter(
                                  (service) => service.service !== item.service
                                );
                                setServices(newServices);
                              }}
                            />
                          </TableCell>
                        </TableRow>
                      );
                    })}
                    <TableRow sx={{ cursor: 'pointer' }} key={'table-row-package-row'}>
                      <TableCell scope='row'>
                        {showAutocomplete ? (
                          <Autocomplete
                            PaperComponent={({ children }) => (
                              <Paper
                                sx={{
                                  backgroundColor: '#F7F7F9',
                                  border: '1px solid #E0E0E0',
                                }}
                              >
                                {children}
                              </Paper>
                            )}
                            disablePortal
                            id='combo-box-demo'
                            sx={{
                              alignContent: 'center',
                              '& .MuiInputBase-input': {
                                fontWeight: '500 !important',
                                fontSize: '14px',
                              },

                              '& .MuiOutlinedInput-root': {
                                padding: 0,
                                paddingLeft: '8px',
                              },
                              '& .MuiTypography-root': {
                                fontSize: '14px',
                                fontWeight: 600,
                              },
                            }}
                            options={serviceList.sort(
                              (a, b) => -b.category.localeCompare(a.category)
                            )}
                            groupBy={(option) => option.category}
                            getOptionLabel={(option) => option.serviceName}
                            renderOption={(props, option) => (
                              <li {...props}>
                                <Box
                                  sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    width: '100%',
                                  }}
                                >
                                  <Typography
                                    sx={{ fontSize: '14px', fontWeight: '600' }}
                                  >
                                    {option.serviceName}
                                  </Typography>
                                  <Typography
                                    sx={{ fontSize: '12px', fontWeight: '600' }}
                                  >
                                    AED {option.servicePrice}
                                  </Typography>
                                </Box>
                              </li>
                            )}
                            renderGroup={(params) => (
                              <li
                                key={params.key}
                                style={{
                                  backgroundColor: '#F7F7F9',
                                }}
                              >
                                <ul
                                  style={{
                                    padding: 0,
                                    paddingLeft: '16px',
                                    backgroundColor: '#F7F7F9',
                                  }}
                                >
                                  <Box>
                                    <ListSubheader
                                      sx={{ padding: 0, backgroundColor: '#F7F7F9' }}
                                    >
                                      {params.group}
                                    </ListSubheader>
                                  </Box>
                                  {params.children}
                                </ul>
                              </li>
                            )}
                            onChange={(event, newValue) => {
                              const { serviceName, service, servicePrice } = newValue;
                              const newService = {
                                serviceName,
                                service,
                                servicePrice,
                                price: servicePrice
                              };

                              if (!services.find((s) => s.service === newService.service)) {
                                setServices(prevServices => [...prevServices, newService]);
                              }
                              setShowAutocomplete(false);
                            }}
                            renderInput={(params) => (
                              <InputText
                                {...params}
                                value={serviceQuery}
                                onChange={(e) => setServiceQuery(e.target.value)}
                                placeholder={t('Search service')}
                                sx={{
                                  '& .MuiAutocomplete-endAdornment': {
                                    display: 'none',
                                  },
                                }}
                              />
                            )}
                          />
                        ) : (
                          <Box
                            display='flex'
                            onClick={() => setShowAutocomplete(true)}
                          >
                            <AddSquare style={{ cursor: 'pointer', width: '14px' }} />{' '}
                            <Body2
                              alignItems='center'
                              justifyContent='center'
                              display='flex'
                              sx={{
                                color: (theme: any) => theme.palette.primary.main,
                                cursor: 'pointer',
                              }}
                            >
                              {t('Add Service')}
                            </Body2>
                          </Box>
                        )}
                      </TableCell>
                      <TableCell>&nbsp;</TableCell>
                      <TableCell>&nbsp;</TableCell>
                      <TableCell>&nbsp;</TableCell>
                      <TableCell>&nbsp;</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
                <Grid item mb={2}>
                  <Body2
                    fontSize={14}
                    fontWeight={500}
                    sx={{
                      textAlign: 'end',
                      mt: 2,
                    }}
                  >
                    {t('Total Price')}: {t('AED')} {discountedTotalPrice?.toFixed(2)}
                  </Body2>
                </Grid>
              </TableContainer>
              {errors.services && touched.services && (
                <ErrorTitle>{errors.services}</ErrorTitle>
              )}
            </Grid>
            <Grid container justifyContent='space-between'>
              <Grid item lg={5.8} mb={3} mr={2}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  {t('Price type')}
                </Body2>
                <Select
                  fullWidth
                  value={values.discountType}
                  onChange={(e) => {
                    setFieldValue('discountType', e.target.value);
                    if (e.target.value === 'service' || e.target.value === 'free') {
                      setFieldValue('discount', 0);
                      setFieldValue('customPrice', 0);
                    }
                  }}
                >
                  {[
                    // { value: 'service', label: t('Service pricing') },
                    { value: 'custom', label: t('Custom pricing') },
                    { value: 'percent', label: t('Percentage discount') },
                    { value: 'free', label: t('Free') },
                  ].map((i) => (
                    <MenuItem key={i.value} value={i.value}>{i.label}</MenuItem>
                  ))}
                </Select>
                {errors.discountType && touched.discountType && (
                  <ErrorTitle>{errors.discountType}</ErrorTitle>
                )}
              </Grid>
              <Grid item lg={5.8} mb={3}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  {values.discountType === 'custom' ? t('Custom price') : t('Discount percentage')}
                </Body2>
                <InputText
                  size='small'
                  placeholder={t('Enter the number')}
                  value={values.discountType === 'custom' ? values.customPrice : values.discount}
                  id={values.discountType === 'custom' ? 'customPrice' : 'discount'}
                  onChange={(e) => {
                    const inputValue = e.target.value;
                    if (values.discountType === 'custom') {
                      setFieldValue('customPrice', inputValue);
                      if (inputValue !== '') {
                        const numericValue = parseFloat(inputValue);
                        const originalTotal = services.reduce((total, service) => total + service.price, 0);
                        const discountPercentage = ((originalTotal - numericValue) / originalTotal) * 100;
                        setFieldValue('discount', discountPercentage > 0 ? discountPercentage.toFixed(2) : '0');
                      } else {
                        setFieldValue('discount', '0');
                      }
                    } else {
                      setFieldValue('discount', inputValue);
                    }
                  }}
                  onBlur={(e) => {
                    handleBlur(e);
                    const value = e.target.value;
                    if (value !== '') {
                      const numericValue = parseFloat(value);
                      if (values.discountType === 'custom') {
                        setFieldValue('customPrice', numericValue.toFixed(2));
                      } else {
                        setFieldValue('discount', numericValue.toFixed(2));
                      }
                    }
                  }}
                  type='text'
                  inputProps={{
                    inputMode: 'decimal',
                    pattern: '[0-9]*[.]?[0-9]*',
                  }}
                  disabled={values.discountType === 'service' || values.discountType === 'free'}
                />
                {values.discountType === 'custom' && (
                  <Body2
                    sx={{
                      color: (theme: any) => theme.palette.grey[600],
                      mt: 1,
                    }}
                  >
                    {t('Discounted by')} {values.discount}%
                  </Body2>
                )}
                {errors.discount && touched.discount && (
                  <ErrorTitle>{errors.discount}</ErrorTitle>
                )}
              </Grid>
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={() => navigate(-1)}>
                {t('Cancel')}
              </Button>
              <Button
                sx={{ px: 4 }}
                disabled={isSubmitting}
                type='submit'
                variant='contained'
              >
                {props.edit ? t('Save') : t('Create')}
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

export default AddComboSetup;



