import { useState } from 'react';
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

import { Body2, InputText } from '@flyksoft/design/components';

import { paymentAtom } from '../PaymentDrawer';

const GiftCardDetail = ({ onCancel, customerId }) => {
  const [query, setQuery] = useState('');
  const [paymentInfo, setPaymentInfo] = useAtom(paymentAtom);
  const [giftCart, setGiftCart] = useState('');

  const { data: customerGifts } = useGetCustomerGifts(customerId, query);

  const giftsList =
    customerGifts?.results?.map((gift) => ({
      label: gift.balance,
      code: gift.code,
      id: gift.id,
    })) || [];

  const filterOptions = createFilterOptions({
    matchFrom: 'any',
    stringify: (option) => `${option.label} ${option.code}`,
  });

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
          onChange={(event, newValue) => setGiftCart(newValue)}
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
              placeholder='Search customer...'
              sx={{
                '& .MuiAutocomplete-endAdornment': {
                  display: 'none',
                },
              }}
            />
          )}
        />
      </Box>

      <Grid marginTop={2} container justifyContent='end' gap={2}>
        <Button
          mr={1}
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
            onClick={() => {
              setPaymentInfo({
                ...paymentInfo,
                giftCard: {
                  id: giftCart.id,
                  balance: giftCart.label,
                },
              });
              onCancel();
            }}
          >
            Pay
          </Button>
        )}
      </Grid>
    </Box>
  );
};

export default GiftCardDetail;
