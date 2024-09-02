import { Button, Select, styled } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useGetBranches } from 'apis/settings/Business/branch';
import { useCreateCombo } from 'apis/settings/combo/comboApis';
import { useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { comboSchema } from 'schemas';

import { Box, MenuItem } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

import { PackageSetupSideBar } from '../PackageSetupSideBar/PackageSetupSideBar';

import { TableCombo } from './partials/TableCombo';

interface IAddComboSetup {
  edit: boolean;
}

export const AddComboSetup: React.FC<IAddComboSetup> = (props) => {
  const matches = useMediaQuery('(min-width:900px)');
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const createCombo = useCreateCombo();

  const { branches, isLoading } = useGetBranches();

  const onSubmit = async (values, actions) => {
    // if (!props.edit) {
    //   await handleCreatePackageSetup(values);
    // } else {
    console.log('values', values)
    await createCombo.mutate(values);
    // }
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
      branch: '65b210a44d8776c7e1c87ed2',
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
            {/* <Grid item mb={2} mr={30}>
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
            </Grid> */}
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
              <TableCombo setFieldValue={setFieldValue} />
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
