import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import RadioGroup from '@mui/material/RadioGroup';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { NewAddressForm } from './partials/NewAddressForm/NewAddressForm';
import { Box } from '@flyksoft/design/components/importer';
import { useNavigate } from 'react-router-dom';

const SendOrderInfo = [
  {
    Title: 'Vendor',
    desc: 'San Pick LLC',
  },
  {
    Title: 'Address',
    desc: 'Dubai',
  },
  {
    Title: 'Date',
    desc: '2/19/2024',
  },
  {
    Title: 'Email',
    desc: 'example@gmail.com',
  },
  {
    Title: 'Phone Number',
    desc: '+164565465',
  },
];

const OrderAddress = [
  { Title: 'Name', desc: 'Flyksoft' },
  { Title: 'Address', desc: 'Dubai' },
  { Title: 'Email', desc: 'flyksoft@gmail.com' },
  { Title: 'Phone Number', desc: '+971552237236' },
];
export const PurchaseSendReady = () => {
  const [address, setAddress] = useState<string>('businessAddress');
  const navigate = useNavigate();

  function handleAddressChange(event: React.ChangeEvent<HTMLInputElement>) {
    setAddress((event.target as HTMLInputElement).value);
  }
  return (
    <>
      <Grid sx={{ display: 'flex', flexDirection: 'column' }}>
        <Grid
          container
          p={2}
          lg={8}
          sx={{
            borderRadius: (theme: any) => theme.spacing(2.5),
            border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
            backgroundColor: (theme: any) => theme.palette.background.paper,
            width: 'auto',
            maxWidth: '600px !important',
          }}
          direction='column'
          m={2}
        >
          <Grid
            item
            lg={12}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Body2 fontWeight={600} fontSize={16}>
              Where do you want to send purchase order?
            </Body2>
            <Button
              sx={{
                borderRadius: (theme) => theme.spacing(1.5),
                backgroundColor: (theme: any) => theme.palette.background.paper,
                border: (theme: any) =>
                  `1px solid ${theme.palette.grey[400]} !important`,
                color: 'black !important',
                p: 1,
                py: 1,
                pl: 2,
                pr: 2,
                fontSize: '16px !important',
              }}
              variant='outlined'
              size='small'
              startIcon={<EditSvg />}
              onClick={() => console.log('edit')}
            >
              Edit
            </Button>
          </Grid>
          {SendOrderInfo.map((sendOrd) => (
            <Grid item lg={12} mt={3}>
              <Body2
                mb={1}
                fontSize={16}
                fontWeight={600}
                sx={{ color: '#808080' }}
              >
                {sendOrd.Title}
              </Body2>
              <Body1 fontSize={15} fontWeight={500}>
                {sendOrd.desc}
              </Body1>
            </Grid>
          ))}
        </Grid>
        <Grid
          container
          p={3}
          lg={8}
          sx={{
            borderRadius: (theme: any) => theme.spacing(2.5),
            border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
            backgroundColor: (theme: any) => theme.palette.background.paper,
            width: 'auto',
            maxWidth: '600px !important',
          }}
          direction='column'
          m={2}
        >
          <Grid item lg={12}>
            <Body2 fontSize={16} fontWeight={600}>
              Where should the order ship to?
            </Body2>
          </Grid>
          <Grid item lg={12} mt={2}>
            <RadioGroup
              aria-labelledby='demo-controlled-radio-buttons-group'
              name='controlled-radio-buttons-group'
              value={address}
              onChange={handleAddressChange}
              sx={{
                display: 'flex',
                flexDirection: 'row',
                width: '100%',
                '.MuiFormControlLabel-root': {
                  marginRight: 1,
                  marginLeft: -0.5,
                },
              }}
            >
              <FormControlLabel
                value={'businessAddress'}
                control={<Radio />}
                label='Business Address'
                onChange={handleAddressChange}
              />

              <FormControlLabel
                value={'newAddress'}
                control={<Radio />}
                label='New Address'
                onChange={handleAddressChange}
              />
            </RadioGroup>
          </Grid>
          {address !== 'newAddress' &&
            OrderAddress.map((sendOrd) => (
              <Grid item lg={12} mt={3}>
                <Body2
                  mb={1}
                  fontSize={16}
                  fontWeight={600}
                  sx={{ color: '#808080' }}
                >
                  {sendOrd.Title}
                </Body2>
                <Body1 fontSize={15} fontWeight={500}>
                  {sendOrd.desc}
                </Body1>
              </Grid>
            ))}
          {address === 'newAddress' && <NewAddressForm />}
        </Grid>
      </Grid>
      <Grid
        container
        lg={8}
        sx={{
          width: 'auto',
          maxWidth: '600px !important',
          justifyContent: 'end',
        }}
        direction='row'
        mt={2}
        mb={2}
        ml={2}
      >
        <Button variant='outlined' sx={{ px: 4, mr: '1rem !important' }}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 5 }}
          variant='contained'
          onClick={() => navigate('/en/product/purchase-checkout')}
        >
          Next
        </Button>
      </Grid>
    </>
  );
};
