import { useState } from 'react';
import { Box, Button, Grid, Typography } from '@mui/material';
import { useAtom } from 'jotai';

import { InputText } from '@flyksoft/design/components';

import { paymentAtom } from '../PaymentDrawer';

const CashDetail = ({ onCancel }) => {
  const [paymentInfo, setPaymentInfo] = useAtom(paymentAtom);
  const [cashValue, setCashValue] = useState('');

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 3 }}>
      <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
        Calculate Cash Change
      </Typography>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          Amount due
        </Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          {paymentInfo.amountToCharge}
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          Amount received
        </Typography>
        <InputText
          value={cashValue}
          onChange={(e) => setCashValue(e.target.value)}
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
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          Change due
        </Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>--</Typography>
      </Box>
      <Grid marginTop={2} container justifyContent='end' gap={2}>
        <Button
          mr={1}
          sx={{ width: 126 }}
          variant='outlined'
          onClick={() => onCancel()}
        >
          Cancel
        </Button>
        <Button
          sx={{ width: 126 }}
          variant='contained'
          onClick={() => {
            setPaymentInfo({
              ...paymentInfo,
              cash: cashValue,
              paymentMethods: [
                ...paymentInfo.paymentMethods,
                { method: 'cash', amount: cashValue },
              ],
              amountToCharge: '',
            });
            onCancel();
          }}
        >
          Confirm
        </Button>
      </Grid>
    </Box>
  );
};

export default CashDetail;
