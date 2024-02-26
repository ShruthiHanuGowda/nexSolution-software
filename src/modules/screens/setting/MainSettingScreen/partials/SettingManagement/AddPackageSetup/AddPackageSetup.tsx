import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { Select, MenuItem, Box } from '@flyksoft/design/components';
import { FormControlLabel, Switch } from '@flyksoft/design/components/importer';
import { TablePackage } from './partials/TablePackage/TablePackage';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import useMediaQuery from '@mui/material/useMediaQuery';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { AddSvg } from '@flyksoft/icons/svg';
export const AddPackageSetup = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const [billing, setBilling] = useState('');
  const [branch, setBranch] = useState('');
  const [vat, setVat] = useState('');
  const [expireDate, setExpireDate] = useState('');
  const [ProductPurchase, setProductPurchase] = useState(false);
  const [additional, setAdditional] = useState(false);
  const [autoRenew, setAutoRenew] = useState(false);
  const [showMembership, setShowMembership] = useState(false);
  const [allowMembership, setAllowMembership] = useState(false);
  const [allowMembershipDiscounts, setAllowMembershipDiscounts] =
    useState(false);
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
          <SideBar>
            <Grid container p={2} direction='column'>
              <Button
                sx={{
                  borderRadius: (theme) => theme.spacing(1.5),
                  p: 0.5,
                  py: 1.2,
                  mt: 0,
                  mb: 3,
                  fontSize: '14px !important',
                }}
                variant='contained'
                size='small'
                fullWidth
                startIcon={<AddSvg />}
                onClick={() => navigate(ROUTES.SETTING_PACKAGE_SETUP.main.href)}
              >
                Add Package
              </Button>
              <Button
                sx={{
                  borderRadius: (theme) => theme.spacing(1.5),
                  p: 0.5,
                  py: 1.2,
                  mt: 0,
                  mb: 3,
                  fontSize: '14px !important',
                }}
                variant='outlined'
                size='small'
                fullWidth
                startIcon={<AddSvg />}
                onClick={() => console.log('hi')}
              >
                Manual Package
              </Button>
            </Grid>
          </SideBar>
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
              Membership Name
            </Body2>
            <InputText size='small' placeholder='Enter the membership name' />
          </Grid>
          <Grid item mb={2} mr={30}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={2}
            >
              Billing Period
            </Body2>
            <Select
              onChange={(value) => {
                setBilling(value);
              }}
              defaultValue='Every month'
              fullWidth
            >
              {[
                { value: 'Every month', lable: 'Every month' },
                { value: 'Every quarterly', lable: 'Every quarterly' },
                { value: 'Every yearly', lable: 'Every yearly' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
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
              onChange={(value) => {
                setBranch(value);
              }}
              defaultValue='Beautiful Minds Salon'
              fullWidth
            >
              {[
                {
                  value: 'Beautiful Minds Salon',
                  lable: 'Beautiful Minds Salon',
                },
                {
                  value: 'Beautiful Minds Salon Business Bay',
                  lable: 'Beautiful Minds Salon Business Bay',
                },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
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
              onChange={(value) => {
                setVat(value);
              }}
              defaultValue='5%'
              fullWidth
            >
              {[
                { value: 'GUCCI', lable: 'GUCCI' },
                { value: 'RALF', lable: 'RALF' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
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
            <InputText size='small' placeholder='e.g. 20' />
          </Grid>
          <Grid item mb={2}>
            <TablePackage />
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
              onChange={(value) => {
                setExpireDate(value);
              }}
              defaultValue='Never'
              fullWidth
            >
              {[
                { value: 'After 1 month', lable: 'After 1 month' },
                { value: 'After 2 month', lable: 'After 2 month' },
                { value: 'After 3 month', lable: 'After 3 month' },
                { value: 'After 4 month', lable: 'After 4 month' },
                { value: 'After 5 month', lable: 'After 5 month' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item mb={2}>
            <FormControlLabel
              control={
                <Switch
                  checked={ProductPurchase}
                  onChange={() => setProductPurchase(!ProductPurchase)}
                  name='Product purchase get a discount'
                />
              }
              label='Product purchase get a discount'
            />
            {ProductPurchase && (
              <Box mt={1} mr={70}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                  mb={2}
                >
                  Product discount
                </Body2>
                <Select
                  onChange={(value) => {
                    setVat(value);
                  }}
                  defaultValue='0%'
                  fullWidth
                >
                  {[
                    { value: 'GUCCI', lable: 'GUCCI' },
                    { value: 'RALF', lable: 'RALF' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Box>
            )}
          </Grid>
          <Grid item mb={2}>
            <FormControlLabel
              control={
                <Switch
                  checked={additional}
                  onChange={() => setAdditional(!additional)}
                  name='Additional services get a discount'
                />
              }
              label='Additional services get a discount'
            />
            {additional && (
              <Box mt={1} mr={70}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                  mb={2}
                >
                  Service discount
                </Body2>
                <Select
                  onChange={(value) => {
                    setVat(value);
                  }}
                  defaultValue='0%'
                  fullWidth
                >
                  {[
                    { value: 'GUCCI', lable: 'GUCCI' },
                    { value: 'RALF', lable: 'RALF' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Box>
            )}
          </Grid>
          <Grid item mb={2}>
            <FormControlLabel
              control={
                <Switch
                  checked={autoRenew}
                  onChange={() => setAutoRenew(!autoRenew)}
                  name='Auto Renew'
                />
              }
              label='Auto Renew'
            />
            {autoRenew && (
              <Box mt={1} mr={70}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                  mb={2}
                >
                  Service discount
                </Body2>
                <Select
                  onChange={(value) => {
                    setAutoRenew(value);
                  }}
                  defaultValue='unlimited'
                  fullWidth
                >
                  {[
                    { value: 'GUCCI', lable: 'GUCCI' },
                    { value: 'RALF', lable: 'RALF' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Box>
            )}
          </Grid>
          <Grid item mb={2}>
            <FormControlLabel
              control={
                <Switch
                  checked={showMembership}
                  onChange={() => setShowMembership(!showMembership)}
                  name='Show memberships online'
                />
              }
              label='Show memberships online'
            />
          </Grid>
          <Grid item mb={2}>
            <FormControlLabel
              control={
                <Switch
                  checked={allowMembership}
                  onChange={() => setAllowMembership(!showMembership)}
                  name='Allow membership discount on top of daily deals'
                />
              }
              label='Allow membership discount on top of daily deals'
            />
          </Grid>
          <Grid item mb={2}>
            <FormControlLabel
              control={
                <Switch
                  checked={allowMembershipDiscounts}
                  onChange={() => setAllowMembershipDiscounts(!showMembership)}
                  name='Allow membership discount on top of other discounts'
                />
              }
              label='Allow membership discount on top of other discounts'
            />
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined'>Cancel</Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
            >
              Create
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Grid>
  );
};
