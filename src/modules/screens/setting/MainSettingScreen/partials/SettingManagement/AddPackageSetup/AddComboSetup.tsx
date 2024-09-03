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

export const AddComboSetup: React.FC<IAddComboSetup> = (props) => {
  const [serviceQuery, setServiceQuery] = useState(' ');
  const [services, setServices] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [showAutocomplete, setShowAutocomplete] = useState(false);

  const { data: searchService } = useGetServicesQuery(serviceQuery);
  const location = useLocation();

  const isInEditMode = location.pathname.includes('/edit');

  console.log('services', services, isInEditMode)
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
  const updatedCombo = useUpdateCombo()

  const { branches, isLoading } = useGetBranches();
  const { data: packageDetail, isLoading: combodetailLoading } = useGetComboDetail(id);

  const onSubmit = async (values, actions) => {
    if (isInEditMode) {
      await updatedCombo.mutate({ ...values, id: packageDetail?.id, services: services });
    } else {
      await createCombo.mutate(values);
    }
  };

  // Update total price whenever services change
  useEffect(() => {
    const newTotalPrice = services.reduce(
      (total, service) => total + service.servicePrice,
      0
    );
    setTotalPrice(newTotalPrice);
  }, [services]);

  useEffect(() => {
    if (packageDetail) {
      // Set Formik values based on serviceDetail
      setValues({
        name: packageDetail?.name,
        branches: packageDetail?.branches?.map((branch) => branch.id),
        rewardPoints: packageDetail?.rewardPoints,
        services: packageDetail?.services,
        discount: packageDetail?.discount,
        discountType: packageDetail?.discountType,

      });
      setServices(packageDetail?.services)
    }
  }, [packageDetail]);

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
      services: [
        // {
        //   service: '',
        //   serviceName: '',
        //   servicePrice: 0,
        // },
      ],
      discount: 0,
      discountType: '',
    },
    validationSchema: comboSchema,
    onSubmit,
  });
  console.log('errors', errors)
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
                  <MenuItem id={cat.id} value={cat.id}>
                    <Checkbox
                      checked={values.branches.indexOf(cat.id) > -1}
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
                    {services?.map((item) => {
                      return (
                        <TableRow sx={{ cursor: 'pointer' }} key={item.id}>
                          <TableCell scope='row'>{item?.serviceName}</TableCell>
                          <TableCell></TableCell>
                          <TableCell></TableCell>
                          <TableCell>
                            <Body2 fontSize={14} fontWeight={500}>
                              {t('AED')} {item?.servicePrice}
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
                    <TableRow sx={{ cursor: 'pointer' }} key={'table row package row'}>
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
                              const newService = { serviceName, service, servicePrice };

                              if (
                                !services.find(
                                  (service) => service.service === newService.service
                                )
                              ) {
                                setServices([...services, newService]);
                                setFieldValue('services', [...services, newService]);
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
                            flexDirection='row'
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
                    {t('Total Price')}: {t('AED')} {totalPrice}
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
                  onChange={(e) =>
                    setFieldValue('discountType', e.target.value)
                  }
                >
                  {[
                    { value: 'custom', lable: t('Custom pricing') },
                    { value: 'percent', lable: t('Percentage discount') },
                    { value: 'free', lable: t('Free') },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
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
                  {t('Retail price')}
                </Body2>
                <InputText
                  size='small'
                  placeholder={t('Enter the number')}
                  value={values.discount}
                  id='discount'
                  onChange={handleChange}
                  onBlur={handleBlur}
                  type='number'
                  inputProps={{
                    min: 0,
                  }}
                />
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
