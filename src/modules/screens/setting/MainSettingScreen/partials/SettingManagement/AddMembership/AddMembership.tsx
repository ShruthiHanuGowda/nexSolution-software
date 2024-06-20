import { useMemo } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
  useAddMembership,
  useGetMembershipSettingsDetails,
} from 'apis/settings/membershipApis';
import { useGetVatsQuery } from 'apis/Vat/vatApis';
import { Formik } from 'formik';
import { useAtomValue } from 'jotai';
import { selectedBranchIdAtom } from 'store/jotai/branch';
import { TBranch } from 'types/business';
import { MEMBERSHIP_DEFAULT, TMembership } from 'types/membership';
import { TVat } from 'types/vat';

import { Box, MenuItem } from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import FormikInputText from '@flyksoft/design/components/formik/FormikInputText';
import FormikSelect from '@flyksoft/design/components/formik/FormikSelect';
import {
  FormControlLabel,
  Grid,
  Switch,
} from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { ROUTES } from '@flyksoft/routes/router';

import SettingSideBar from './partials/SettingSideBar/SettingSideBar';
import { TableMembership } from './partials/TableMembership/TableMembership';

export const AddMemberShip = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const { membership } = useGetMembershipSettingsDetails(id!);
  const selectedBranchID = useAtomValue(selectedBranchIdAtom);
  const matches = useMediaQuery('(min-width:900px)');
  const { data: vats } = useGetVatsQuery();
  const { addMembership } = useAddMembership();
  const initialEditValue = useMemo(() => {
    if (!membership) {
      return membership;
    }
    let { ...editMembership } = membership;
    if (typeof membership?.vat === 'object') {
      editMembership = { ...editMembership, vat: (membership.vat as TVat).id };
    }
    if (typeof membership?.branch === 'object') {
      editMembership = {
        ...editMembership,
        branch: (membership.branch as TBranch).id,
      };
    }
    return editMembership;
  }, [membership]);

  return (
    <Formik<TMembership>
      initialValues={
        initialEditValue || { ...MEMBERSHIP_DEFAULT, branch: selectedBranchID! }
      }
      enableReinitialize
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      onSubmit={async ({ ...values }, actions) => {
        await addMembership({
          ...values,
          items: values.items.map((x) => ({
            ...x,
            services: x.services.map((service) => service.id),
          })),
        });
        actions.resetForm();
        navigate(ROUTES.SETTING_MEMBERSHIP_HOME.main.href);
      }}
    >
      {(props) => (
        <Grid
          component='form'
          onSubmit={props.handleSubmit}
          container
          sx={{
            border: (theme) => `2px solid ${theme.palette.grey[300]}`,
            borderRadius: (theme) => theme.spacing(4.5),
            boxShadow: (theme) => theme.shadows[11],
            backgroundColor: (theme) => theme.palette.grey[100],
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
              <SettingSideBar />
            </Grid>
          )}
          <Grid item xl={9.5} lg={8.5} md={9} sm={12} xs={12}>
            <Grid
              container
              m={5}
              mr={25}
              p={2}
              sx={{
                borderRadius: (theme) => theme.spacing(2.5),
                border: (theme) => `2px solid ${theme.palette.grey[200]}`,
                backgroundColor: (theme) => theme.palette.background.paper,
                width: '800px',
              }}
              direction='column'
            >
              <Grid item>
                <Body2
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: '20px',
                  }}
                  mb={2}
                >
                  New Membership
                </Body2>
              </Grid>
              <Grid item mb={2} mr={30}>
                <Body2
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={2}
                >
                  Membership Name
                </Body2>
                <FormikInputText
                  name='name'
                  size='small'
                  placeholder='Enter the membership name'
                />
              </Grid>
              <Grid item mb={2} mr={30}>
                <Body2
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={2}
                >
                  Billing Period
                </Body2>
                <FormikSelect name='period'>
                  {[
                    { value: 'monthly', lable: 'Every month' },
                    { value: 'quaterly', lable: 'Every quarterly' },
                    { value: 'yearly', lable: 'Every yearly' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </FormikSelect>
              </Grid>
              <Grid item mb={2} mr={30}>
                <Body2
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={2}
                >
                  Vat
                </Body2>
                <FormikSelect name='vat'>
                  {vats?.results?.map((i) => (
                    <MenuItem value={i.id}>{i.amount}%</MenuItem>
                  ))}
                </FormikSelect>
              </Grid>
              <Grid item mb={2} mr={30}>
                <Body2
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={2}
                >
                  Reward Points
                </Body2>
                <FormikInputText
                  name='rewardPoints'
                  placeholder='e.g. 20'
                  type='number'
                  inputProps={{
                    min: 0,
                  }}
                />
              </Grid>
              <Grid item mb={2} mr={30}>
                <Body2
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={2}
                >
                  Price
                </Body2>
                <FormikInputText
                  name='price'
                  placeholder='e.g. 20'
                  type='number'
                  inputProps={{
                    min: 0,
                  }}
                />
              </Grid>
              <Grid item mb={2}>
                <TableMembership />
              </Grid>
              <Grid item mb={2}>
                <Body2
                  fontSize={14}
                  fontWeight={500}
                  sx={{
                    textAlign: 'end',
                  }}
                >
                  Total Price: AED{' '}
                  {props.values.items.reduce(
                    (acc, cur) => acc + cur.price || 0,
                    0
                  )}{' '}
                  {props.values.period}
                </Body2>
              </Grid>
              <Grid item mb={2} mr={30}>
                <Body2
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={2}
                >
                  Expire Date
                </Body2>
                <FormikSelect name='expireMonths' fullWidth>
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
                    <MenuItem value={i}>
                      {i ? `After ${i} month` : 'No expiration'}
                    </MenuItem>
                  ))}
                </FormikSelect>
              </Grid>
              <Grid item mb={2}>
                <FormControlLabel
                  control={
                    <Switch
                      {...props.getFieldProps('productDiscount.isActive')}
                    />
                  }
                  label='Product purchase get a discount'
                />
                {!!props.values.productDiscount.isActive && (
                  <Box mt={1} mr={70}>
                    <Body2
                      sx={{
                        color: (theme) => theme.palette.text.primary,
                        fontWeight: 500,
                        fontSize: 13,
                      }}
                      mb={2}
                    >
                      Product discount
                    </Body2>
                    <FormikInputText
                      name='productDiscount.discount'
                      type='number'
                    />
                  </Box>
                )}
              </Grid>
              <Grid item mb={2}>
                <FormControlLabel
                  control={
                    <Switch
                      {...props.getFieldProps('serviceDiscount.isActive')}
                    />
                  }
                  label='Service purchase get a discount'
                />
                {!!props.values.serviceDiscount.isActive && (
                  <Box mt={1} mr={70}>
                    <Body2
                      sx={{
                        color: (theme) => theme.palette.text.primary,
                        fontWeight: 500,
                        fontSize: 13,
                      }}
                      mb={2}
                    >
                      Service discount
                    </Body2>
                    <FormikInputText
                      name='serviceDiscount.discount'
                      type='number'
                    />
                  </Box>
                )}
              </Grid>
              <Grid item mb={2}>
                <FormControlLabel
                  {...props.getFieldProps('allowAutoRenew')}
                  control={<Switch />}
                  label='Auto Renew'
                />
              </Grid>
              <Grid item mb={2}>
                <FormControlLabel
                  {...props.getFieldProps('enableSaleOnline')}
                  control={<Switch name='Show memberships online' />}
                  label='Show memberships online'
                />
              </Grid>
              <Grid item mb={2}>
                <FormControlLabel
                  {...props.getFieldProps('enableOnTopOfDailydeal')}
                  control={
                    <Switch name='Allow membership discount on top of daily deals' />
                  }
                  label='Allow membership discount on top of daily deals'
                />
              </Grid>
              <Grid item mb={2}>
                <FormControlLabel
                  {...props.getFieldProps('enableOnTopOfOtherDiscount')}
                  control={
                    <Switch name='Allow membership discount on top of other discounts' />
                  }
                  label='Allow membership discount on top of other discounts'
                />
              </Grid>
              <Box
                sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}
              >
                <Link to={ROUTES.SETTING_MEMBERSHIP_HOME.main.href}>
                  <Button variant='outlined'>Cancel</Button>
                </Link>
                <Button
                  type='submit'
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                >
                  {id ? 'Edit' : 'Create'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      )}
    </Formik>
  );
};
