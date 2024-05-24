import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Select, styled } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useGetServicesQuery } from 'apis';
import { useGetProducts } from 'apis/Product/ProductApi';
import { useGetBranches } from 'apis/settings/Business/branch';
import {
  useCreatePackageSetup,
  useEditPackage,
  useGetPackageSettingsDetails,
} from 'apis/settings/PackageSetup/PackageSetup';
import { useGetVatsQuery } from 'apis/Vat/vatApis';
import { useFormik } from 'formik';
import { packageSchema } from 'schemas';
import { GroupMember } from 'types/PackageSetup/GroupMember';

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
interface IAddPackageSetup {
  edit: boolean;
}

export const AddPackageSetup: React.FC<IAddPackageSetup> = (props) => {
  const matches = useMediaQuery('(min-width:900px)');
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    handleCreatePackageSetup,
    isLoading: createPackageLoading,
    isSuccess,
  } = useCreatePackageSetup();

  const {
    handleEditPackage,
    isLoading: editPackageLoading,
    isSuccess: isEditSuccess,
  } = useEditPackage(id);
  const { branches, isLoading } = useGetBranches();
  const { data: vats } = useGetVatsQuery();
  const { data: menueServices, isLoading: getServicesLoading } =
    useGetServicesQuery();
  const { data: menueProducts, isLoading: loadingProduct } = useGetProducts(
    '',
    '',
    'category',
    ''
  );

  const { packageDetail, isLoading: isLoadingPackageDetail } =
    useGetPackageSettingsDetails(id);
  console.log('packageDetail: ', packageDetail);
  const [groupMembers, setGroupMembers] = useState<GroupMember[]>([]);
  const onSubmit = async (values, actions) => {
    if (!props.edit) {
      await handleCreatePackageSetup(values);
    } else {
      await handleEditPackage(values);
    }
  };
  useEffect(() => {
    if (isEditSuccess) {
      navigate(-1);
    }
  }, [isEditSuccess]);
  useEffect(() => {
    const serviceItem = groupMembers.map((service) => {
      return {
        quantity: service.qty,
        price: service.groupPrice,
        services: service.serviceGroups.map((srvGroup) => srvGroup.id),
        products: service.productGroups.map((prdGroup) => prdGroup.id),
      };
    });
    setFieldValue('items', serviceItem);
  }, [groupMembers]);

  useEffect(() => {
    if (isSuccess) {
      resetForm();
    }
  }, [isSuccess]);

  const calculateTotalPrice = () => {
    let Total = 0;
    groupMembers?.map((grp) => {
      grp?.serviceGroups?.map((srv) => {
        Total += srv?.price;
      });
    });
    groupMembers?.map((grp) => {
      grp?.productGroups?.map((prd) => {
        Total += prd?.price;
      });
    });
    return Total;
  };

  useEffect(() => {
    if (props.edit && !isLoadingPackageDetail) {
      const editGroupMembers = packageDetail.items.map((itm) => {
        return {
          serviceGroups: itm.services,
          productGroups: itm.products,
          addServiceActivated: false,
          addProductActivated: false,
          groupPrice: itm.price,
          qty: itm.quantity,
        };
      });
      setGroupMembers(editGroupMembers);
      const foundedVat = vats?.results.find(
        (vt) => vt.id === packageDetail?.vat?.id
      );
      const foundedBranch = branches?.find(
        (brnch) => brnch.id === packageDetail?.branch?.id
      );

      setValues({
        ...packageDetail,
        vat: foundedVat?.id || '',
        branch: foundedBranch?.id || '',
        items: packageDetail.items.map((itm) => {
          return {
            services: itm.services.map((srv) => srv.id),
            products: itm.products.map((srv) => srv.id),
            price: itm.price,
            quantity: itm.quantity,
          };
        }),
      });
    }
  }, [packageDetail, isLoadingPackageDetail]);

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
      expireMonths: 1,
      initialPayments: {
        isActive: false,
        discount: 0,
      },
      showOnline: false,
      items: [],
    },
    validationSchema: packageSchema,
    onSubmit,
  });
  const totalPrice = () => {
    let total = 0;
    groupMembers?.map((grp) => {
      total += parseInt(grp?.price);
    });
    return total;
  };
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
                {props.edit ? 'Edit Package' : ' New Package'}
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
                type='number'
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
              <TablePackage
                menueservices={menueServices || []}
                menueproducts={menueProducts || []}
                groupMembers={groupMembers}
                setGroupMembers={setGroupMembers}
              />
              {errors?.items?.length && touched.items && (
                <ErrorTitle>
                  please make sure to put correct quantity and price for groups
                </ErrorTitle>
              )}
            </Grid>
            <Grid item mb={2}>
              <Body2
                fontSize={14}
                fontWeight={500}
                sx={{
                  textAlign: 'end',
                }}
              >
                Total Price: AED {totalPrice()} / month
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
                    checked={values.initialPayments.isActive}
                    onChange={() =>
                      setFieldValue('initialPayments', {
                        discount: values?.initialPayments?.discount,
                        isActive: !values.initialPayments.isActive,
                      })
                    }
                    name='Discount initial payments'
                  />
                }
                label='Discount initial payments'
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
                    Discount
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
              <Button variant='outlined' onClick={() => navigate(-1)}>
                Cancel
              </Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                disabled={isSubmitting}
                type='submit'
              >
                {props.edit ? 'Save' : 'Create'}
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
