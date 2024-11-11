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

const GiftCardDetail = ({ onCancel, customerId, handlePostInfo }) => {
  const [query, setQuery] = useState('');
  const [paymentInfo, setPaymentInfo] = useAtom(paymentAtom);
  const [giftCart, setGiftCart] = useState<{ label: string; id: string }>();
  const [amount, setAmount] = useState<string>('');
  const { data: customerGifts } = useGetCustomerGifts(customerId, query);
  const [giftCardId, setGiftCardId] = useState("")

  console.log("giftCardId giftCardValue", giftCardId, amount)

  const giftsList =
    customerGifts?.results?.map((gift) => ({
      label: gift.balance,
      code: gift.code,
      id: gift.id,
    })) || [];

  const filterOptions = createFilterOptions({
    matchFrom: 'any',
    stringify: (option: any) => `${option.label} ${option.code}`,
  });

  const handleAmountChange = (e) => {
    const value = e.target.value;
    setAmount(value);

    // Convert value to a number for further operations
    const numericValue = Number(value);

    // Update paymentInfo state
    setPaymentInfo((prevPaymentInfo) => {
      // If amount is greater than 0, create a new paymentMethods array
      if (numericValue > 0) {
        return {
          ...prevPaymentInfo,
          // giftcard: value, // Update giftcard with the input value
          giftCard: {
            id: giftCardId,
            balance: amount,
          },
          paymentMethods: [
            // Maintain only the latest gift card entry
            {
              method: 'giftcard',
              amount: amount,
            },
          ],
        };
      } else {
        // If amount is 0 or negative, remove giftcard from paymentMethods
        return {
          ...prevPaymentInfo,
          giftCard: {
            id: "",
            balance: "",
          }, // Optionally clear the giftcard state
          paymentMethods: prevPaymentInfo.paymentMethods.filter(
            (method) => method.method !== 'giftcard'
          ), // Remove giftcard entry
        };
      }
    });
  };

  // Update paymentInfo when gift card is selected
  const handleGiftCardChange = (event, newValue) => {
    console.log("newValue", newValue?.id)
    setGiftCardId(newValue.id)
    setGiftCart(newValue);
    const newAmount = newValue ? newValue.label : ''; // Get the selected gift card amount

    // Update the amount and paymentInfo
    setAmount(newAmount);

    // Update paymentInfo with the selected gift card and the existing amount
    setPaymentInfo((prevPaymentInfo) => ({
      ...prevPaymentInfo,
      // giftcard: newAmount, // Update giftcard with the selected balance
      giftCard: {
        id: giftCardId,
        balance: amount,
      },
      paymentMethods: [
        {
          method: 'giftcard',
          amount: Number(newAmount), // Set the amount based on selected gift card balance
        },
      ],
    }));
  };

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
          onChange={handleGiftCardChange}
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
            onChange={handleAmountChange}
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
            onClick={() => {
              // Finalize the payment with the selected gift card
              handlePostInfo();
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
