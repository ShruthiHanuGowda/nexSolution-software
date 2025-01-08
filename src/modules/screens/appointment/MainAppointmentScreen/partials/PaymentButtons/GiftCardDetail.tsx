import {
  Autocomplete,
  Box,
  Button,
  createFilterOptions,
  Grid,
  Typography,
} from '@mui/material';
import { useGetCustomerGifts } from 'apis/Category/categoryApi';
import { useAtom } from 'jotai';
import { useState } from 'react';

import { Body2, InputText } from '@flyksoft/design/components';

import { paymentAtom } from '../PaymentDrawer';

const GiftCardDetail = ({ onCancel, customerId, remainingBalance, handlePostInfo }) => {
  const [query, setQuery] = useState('');
  const [paymentInfo, setPaymentInfo] = useAtom(paymentAtom);
  const [giftCart, setGiftCart] = useState<{ label: string, id: string }>();
  const [amount, setAmount] = useState<string>('');
  // const { data: customerGifts } = useGetCustomerGifts(customerId, query);
  const { data: customerGifts } = useGetCustomerGifts(customerId, query);

  const giftsList =
    customerGifts?.results?.filter(item => Number(item?.balance) > 0).map((gift) => ({
      label: gift.balance,
      code: gift.code,
      id: gift.id,
    })) || [];

  const filterOptions = createFilterOptions({
    matchFrom: 'any',
    stringify: (option: any) => `${option.label} ${option.code}`,
  });


  const handleSubmit = (giftCart) => {
    setPaymentInfo({
      ...paymentInfo,
      giftCard: {
        id: giftCart.id,
        balance: amount,
      },
    });
    if (Number(amount) > Number(remainingBalance) || Number(amount) == Number(remainingBalance)) {
      handlePostInfo({
        giftCard: {
          id: giftCart.id,
          balance: amount,
        }
      })
    }
    onCancel();
  }


  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 3 }}>
      <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
        Gift card payment
      </Typography>
      <Box>
        <Typography sx={{ fontSize: '14px', fontWeight: '500', mb: 1 }}>
          Search gift cards
        </Typography>
        <Autocomplete
          disablePortal
          filterOptions={filterOptions}
          sx={{
            '& .MuiAutocomplete-endAdornment': {
              height: 'unset',
            },
            '&.MuiAutocomplete-root': {
              height: 'unset',
              width: '100%',
            },
          }}
          options={giftsList}
          onChange={(event, newValue) => {
            setGiftCart(newValue);
            setAmount(newValue.label);
          }}
          renderOption={(props, option) => (
            <Box
              component='li'
              {...props}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start !important',
                backgroundColor: '#F7F7F9',
              }}
            >
              <Body2 sx={{ fontSize: '14px', fontWeight: '500' }}>
                Balance: {option.label}
              </Body2>
              <Body2
                sx={{
                  fontSize: '12px',
                  fontWeight: '500',
                  color: '#808080',
                }}
              >
                Code: {option.code}
              </Body2>
            </Box>
          )}
          renderInput={(params) => (
            <InputText
              {...params}
              // value={query}
              onChange={(e) => {
                setQuery(e.target.value);
              }}
              placeholder='Search gift cards...'
              sx={{
                '& .MuiAutocomplete-endAdornment': {
                  display: 'none',
                },
              }}
            />
          )}
        />
      </Box>
      {giftCart && (
        <Grid item lg={5.8} mb={3}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 500,
            }}
            mb={1}
          >
            Amount to charge
          </Body2>
          <InputText
            size='small'
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            type='number'
            inputProps={{
              min: 0,
            }}
          />
        </Grid>
      )}
      <Grid marginTop={2} container justifyContent='end' gap={2}>
        <Button
          sx={{ width: 126 }}
          variant='outlined'
          onClick={() => {
            onCancel();
          }}
        >
          Cancel
        </Button>
        {giftCart && (
          <Button
            sx={{ width: 126 }}
            variant='contained'
            onClick={() => handleSubmit(giftCart)}
          >
            Submit
          </Button>
        )}
      </Grid>
    </Box>
  );
};

export default GiftCardDetail;