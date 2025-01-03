import useMediaQuery from '@mui/material/useMediaQuery';
import {
  useAddMembership,
  useGetMembershipSettingsDetails,
} from 'apis/settings/membershipApis';
import { useGetVatsQuery } from 'apis/Vat/vatApis';
import { Formik } from 'formik';
import { useAtomValue } from 'jotai';
import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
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

import { MembershipAndPackageGroupItems } from '@flyksoft/modules/Components/MembershipAndPackageGroupItems/MembershipAndPackageGroupItems';
import SettingSideBar from './partials/SettingSideBar/SettingSideBar';

const AddMemberShip = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const { membership } = useGetMembershipSettingsDetails(id!);
  const selectedBranchID = useAtomValue(selectedBranchIdAtom);
  const matches = useMediaQuery('(min-width:900px)');
  const { data: vats } = useGetVatsQuery();
  const [items, setItems] = useState<any[]>([]);
  const { addMembership } = useAddMembership();
  const [loading, setLoading] = useState<boolean>(false);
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
        setLoading(true);
        await addMembership({
          ...values,
          items: items.map((x) => ({
            ...x,
            services: x?.services?.map((service) => service.id) ?? [],
          })),
        });
        setLoading(false);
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
            height: 'calc(100vh - 135px)',
            overflowY: 'hidden',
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
          <Grid item xl={9.5} lg={9} md={9} sm={12} xs={12} sx={{
            height: 'calc(100vh - 135px)',
            overflowY: 'scroll',
            overflowX: 'hidden',
          }}>
            <Grid
              container
              m={2}
              p={2}
              sx={{
                borderRadius: (theme) => theme.spacing(2.5),
                border: (theme) => `2px solid ${theme.palette.grey[200]}`,
                backgroundColor: (theme) => theme.palette.background.paper,
                width: 'calc(100% - 30px)',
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
                  {id ? 'Edit' : 'New'} Membership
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
                  required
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
                  Description
                </Body2>
                <FormikInputText
                  multiline
                  required
                  rows={3}
                  name='description'
                  size='small'
                  placeholder='Enter description'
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
                <MembershipAndPackageGroupItems disableProducts enableDiscountMode onChange={(groupItems) => setItems(groupItems)} default={membership} />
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
                  {...props.getFieldProps('productDiscount.isActive')}
                  control={
                    <Switch
                      checked={props.values.productDiscount.isActive}
                    />
                  }
                  label='Product purchase get a discount'
                />
                {props.values.productDiscount.isActive && (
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
                  {...props.getFieldProps('serviceDiscount.isActive')}
                  control={
                    <Switch
                      checked={props.values.serviceDiscount.isActive}
                    />
                  }
                  label='Service purchase get a discount'
                />
                {props.values.serviceDiscount.isActive && (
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

                  control={<Switch checked={props.values.allowAutoRenew} name='allowAutoRenew' />}
                  label='Auto Renew'
                />
              </Grid>
              <Grid item mb={2}>
                <FormControlLabel
                  {...props.getFieldProps('enableSaleOnline')}
                  control={<Switch checked={props.values.enableSaleOnline} name='enableSaleOnline' />}
                  label='Show memberships online'
                />
              </Grid>
              <Grid item mb={2}>
                <FormControlLabel
                  {...props.getFieldProps('enableOnTopOfDailydeal')}
                  control={
                    <Switch checked={props.values.enableOnTopOfDailydeal} name='enableOnTopOfDailydeal' />
                  }
                  label='Allow membership discount on top of daily deals'
                />
              </Grid>
              <Grid item mb={2}>
                <FormControlLabel
                  {...props.getFieldProps('enableOnTopOfOtherDiscount')}
                  control={
                    <Switch checked={props.values.enableOnTopOfOtherDiscount} name='enableOnTopOfOtherDiscount' />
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
                  loading={loading}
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

export default AddMemberShip;