import { useState } from 'react';
import { Box, Grid, Typography } from '@mui/material';

import { Button } from '@flyksoft/design/components';

import { WarningBalanceModal } from './WarningBalanceModal';

const CustomerBalance = ({
  balance,
  remainingBalance,
  onCancel,
  handlePostInfo,
}) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <WarningBalanceModal
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={() => {
          onCancel();
          handlePostInfo();
        }}
      />
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 3 }}>
        <Typography sx={{ fontSize: '16px', fontWeight: '600', mb: 2 }}>
          Balance Payment
        </Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          Current balance: AED {parseFloat(balance).toFixed(2)}
        </Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          Pay AED {parseFloat(remainingBalance).toFixed(2)} with your balance?
        </Typography>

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
          <Button
            sx={{ width: 126 }}
            variant='contained'
            onClick={() => {
              if (balance < 0 || balance < remainingBalance) {
                setOpen(true);
              } else {
                onCancel();
                handlePostInfo();
              }
            }}
          >
            Pay
          </Button>
        </Grid>
      </Box>
    </>
  );
};

export default CustomerBalance;
