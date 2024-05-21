import { Box, Button, Typography } from '@mui/material';
import { useAtom } from 'jotai';

import { InputText } from '@flyksoft/design/components';

import { paymentAtom } from '../PaymentDrawer';

const PaymentButtons = ({
  onUserPointClick,
  onCreditClick,
  onCashClick,
  onGiftClick,
  onSelfClick,
}) => {
  const [paymentInfo, setPaymentInfo] = useAtom(paymentAtom);

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          p: 3,
          alignItems: 'center',
        }}
      >
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          Amount to charge
        </Typography>
        <InputText
          value={paymentInfo.amountToCharge}
          onChange={(e) =>
            setPaymentInfo({ ...paymentInfo, amountToCharge: e.target.value })
          }
          sx={{
            width: '108px',
            '& .MuiInputBase-root': {
              width: '108px',
              height: '30px',
            },
            fontSize: '16px',
            fontWeight: '500',
          }}
        >
          --
        </InputText>
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          p: 3,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Box sx={{ display: 'flex', gap: 2 }}>
          {!paymentInfo.userPointPayment && (
            <Button
              sx={{
                width: '160px',
              }}
              variant='contained'
              onClick={() => onUserPointClick()}
            >
              Use Point
            </Button>
          )}
          {!paymentInfo.selfPayment && (
            <Button
              sx={{ width: '160px' }}
              variant='contained'
              onClick={() => onSelfClick()}
            >
              Self Checkout
            </Button>
          )}
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          {!paymentInfo.creditCardPayment && (
            <Button
              sx={{ width: '160px' }}
              variant='contained'
              onClick={() => onCreditClick()}
            >
              Credit Card
            </Button>
          )}
          {!paymentInfo.cashPayment && (
            <Button
              sx={{ width: '160px' }}
              variant='contained'
              onClick={() => onCashClick()}
            >
              Cash
            </Button>
          )}
        </Box>
        {!paymentInfo.giftPayment && (
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Button
              sx={{ width: '160px' }}
              variant='contained'
              onClick={() => onGiftClick()}
            >
              Gift Card
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default PaymentButtons;
