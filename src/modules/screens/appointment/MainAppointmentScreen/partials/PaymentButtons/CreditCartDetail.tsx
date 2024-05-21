import { Box, Button, Grid, Typography } from '@mui/material';

import { InputText } from '@flyksoft/design/components';

const CreditCartDetail = ({ onCancel }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 3 }}>
      <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
        Credit card payment
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          Amount Due
        </Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>--</Typography>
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
          //   value={amountCharge}
          //   onChange={(e) => setAmountCharge(e.target.value)}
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
      <Grid marginTop={2} container justifyContent='end' gap={2}>
        <Button
          mr={1}
          sx={{ width: 126 }}
          variant='outlined'
          onClick={() => onCancel()}
        >
          Cancel
        </Button>
        <Button sx={{ width: 126 }} variant='contained'>
          Confirm
        </Button>
      </Grid>
    </Box>
  );
};

export default CreditCartDetail;
