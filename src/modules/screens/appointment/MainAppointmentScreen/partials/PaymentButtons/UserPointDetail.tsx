import { Box, Button, Grid, Typography } from '@mui/material';

import { InputText } from '@flyksoft/design/components';

const UserPointDetail = ({ onCancel }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 3 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          Your points
        </Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>--</Typography>
      </Box>
      <Typography
        sx={{ fontSize: '14px', fontWeight: '500', color: '#808080' }}
      >
        You can get 5% discount for every 100 points.
      </Typography>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          Use point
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
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          Discount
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
        <Button sx={{ width: 126 }} variant='contained' disabled={true}>
          Pay
        </Button>
      </Grid>
    </Box>
  );
};

export default UserPointDetail;
