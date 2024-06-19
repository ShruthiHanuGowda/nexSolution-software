import { Box, Button, Grid, Typography } from '@mui/material';

const CustomerBalance = ({ onCancel, remainingBalance, handlePostInfo }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 3 }}>
      <Typography sx={{ fontSize: '16px', fontWeight: '600', mb: 2 }}>
        Balance Payment
      </Typography>
      <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
        Current balance: AED {parseFloat(remainingBalance).toFixed(2)}
      </Typography>
      <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
        Pay AED {parseFloat(remainingBalance).toFixed(2)} with your balance?
      </Typography>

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
        <Button
          sx={{ width: 126 }}
          variant='contained'
          onClick={() => {
            onCancel();
            handlePostInfo();
          }}
        >
          Pay
        </Button>
      </Grid>
    </Box>
  );
};

export default CustomerBalance;
