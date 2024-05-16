import { Box, Button, Grid, Typography } from '@mui/material';

import { AutoComplete } from '@flyksoft/design/components';

const CreditCartDetail = ({ onCancel }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, p: 3 }}>
      <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
        Credit card payment
      </Typography>
      <Typography
        sx={{ fontSize: '16px', fontWeight: '500', color: '#808080' }}
      >
        Select the credit card to charge AED 90.00 to:
      </Typography>
      <Box>
        <Typography sx={{ fontSize: '14px', fontWeight: '500' }}>
          Credit card
        </Typography>
        <AutoComplete option={[]} />
      </Box>
      <Typography
        sx={{
          fontSize: '14px',
          fontWeight: '500',
          textDecorationLine: 'underline',
        }}
      >
        Or add a new credit card
      </Typography>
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
          Charge
        </Button>
      </Grid>
    </Box>
  );
};

export default CreditCartDetail;
