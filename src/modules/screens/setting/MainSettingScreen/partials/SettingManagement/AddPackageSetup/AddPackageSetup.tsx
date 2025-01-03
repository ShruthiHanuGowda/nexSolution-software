import { Checkbox, ListItemText, Select, styled } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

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

import { Box, Button, MenuItem } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

import { PackageSetupSideBar } from '../PackageSetupSideBar/PackageSetupSideBar';

import { MembershipAndPackageGroupItems } from '@flyksoft/modules/Components/MembershipAndPackageGroupItems/MembershipAndPackageGroupItems';
import { useAtomValue } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';
interface IAddPackageSetup {
  edit: boolean;
}

const AddPackageSetup: React.FC<IAddPackageSetup> = (props) => {
  const matches = useMediaQuery('(min-width:900px)');
  const { t } = useTranslation();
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
  } = useEditPackage(id!);
  const { branches, isLoading } = useGetBranches();
  const { data: vats } = useGetVatsQuery();
  const branchId = useAtomValue(selectedBranchIdAtom);
  const [loading, setLoading] = useState<boolean>(false);

  const { packageDetail, isLoading: isLoadingPackageDetail } =
    useGetPackageSettingsDetails(id);
  const [groupMembers, setGroupMembers] = useState<GroupMember[]>([]);
  useEffect(() => {
    if (!props.edit) {
      resetForm();
      setGroupMembers([]);
    }
  }, [props?.edit]);
  const onSubmit = async (values, actions) => {
    setLoading(true);

    if (!props.edit) {
      await handleCreatePackageSetup(values, {
        onSuccess() {
          setLoading(false)
        },
        onError() {
          setLoading(false)
        }
      });
    } else {
      await handleEditPackage(values, {
        onSuccess() {
          setLoading(false)
        },
        onError() {
          setLoading(false)
        }
      });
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
        quantity: service.quantity,
        price: service.price,
        services: service.services.map((srvGroup) => srvGroup.id),
        products: service.products.map((prdGroup) => prdGroup.id),
      };
    });
    setFieldValue('items', serviceItem);
  }, [groupMembers]);

  useEffect(() => {
    if (!values.vat) {
      setFieldValue('vat', vats?.results?.[0]?.id);
    }
    // if (!values.branches) {
    //   setFieldValue('branches', branches?.[0]?.id);
    // }
  }, [branches, vats]);

  useEffect(() => {
    if (isSuccess) {
      resetForm();
    }
  }, [isSuccess]);

  useEffect(() => {
    // If there is a branchId, set it as the default selected value
    if (branchId) {
      setFieldValue('branches', [branchId]);
    }
  }, [branchId]);

  useEffect(() => {
    if (props.edit && !isLoadingPackageDetail && packageDetail) {
      const editGroupMembers = packageDetail.items.map((itm) => {
        return {
          services: itm.services,
          products: itm.products,
          addServiceActivated: false,
          addProductActivated: false,
          price: itm.price,
          quantity: itm.quantity,
          id: itm.id,
        };
      });
      setGroupMembers(editGroupMembers);
      const foundedVat = vats?.results.find(
        (vt) => vt.id === packageDetail?.vat?.id
      );
      const foundedBranch = branches?.find(
        (brnch) => brnch.id === packageDetail?.branches?.id
      );

      setValues({
        ...(packageDetail as any),
        vat: foundedVat?.id || '',
        branches: packageDetail?.branches?.map((branch) => branch.id),
        items: packageDetail?.items?.map((itm) => {
          return {
            id: itm.id,
            services: itm.services.map((srv) => srv.id),
            products: itm.products.map((srv) => srv.id),
            price: itm.price,
            quantity: itm.quantity,
          };
        }) ?? [],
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
      vat: undefined,
      branches: [],
      name: '',
      description: '',
      pointsReward: 0,
      expireMonths: 1,
      initialPayments: {
        isActive: false,
        discount: 0,
      },
      showOnline: false,
      items: [] as any[],
    } as {
      branches?: string | [],
      vat?: string | undefined,
      name: string,
      description: string | undefined,
      pointsReward: number,
      expireMonths: number,
      initialPayments: {
        isActive: boolean,
        discount: number,
      },
      showOnline: boolean,
      items: any[],
      [property: string]: any,
    },
    validationSchema: packageSchema,
    onSubmit,
  });

  const totalPrice = () => {
    let total = 0;
    groupMembers?.map((grp) => {
      total += grp?.price ?? 0;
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
            m={3}
            p={2}
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.background.paper,
              width: 'calc(100% - 30px)',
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
                {props.edit ? t('Edit Package') : t('New Package')}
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
                      .filter((branch) => selected.includes(branch.id))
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
                {t('Vat')}
              </Body2>
              <Select
                defaultValue='5%'
                fullWidth
                value={values.vat || vats?.results?.[0]?.id || ''}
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
                {t('Reward Points')}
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
                {t('Description')}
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
              <MembershipAndPackageGroupItems default={packageDetail} onChange={(group) => setGroupMembers(group)} />
              {errors?.items?.length && touched.items && (
                <ErrorTitle>
                  {t(
                    'please make sure to put correct quantity and price for groups'
                  )}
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
                fullWidth
                value={values.expireMonths}
                onChange={(e) => setFieldValue('expireMonths', e.target.value)}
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
                label={t('Show package online')}
              />
            </Grid>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={() => navigate(-1)}>
                {t('Cancel')}
              </Button>
              <Button variant='contained' loading={loading} sx={{ px: 4 }}
                onClick={() => { }}
                disabled={isSubmitting} type='submit'>
                {props.edit ? t('Save') : t('Create')}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </form >
  );
};

export default AddPackageSetup;
const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
});
