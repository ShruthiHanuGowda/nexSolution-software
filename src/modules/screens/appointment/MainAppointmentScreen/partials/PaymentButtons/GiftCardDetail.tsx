import { Box, Button, Grid, Typography } from '@mui/material';

import { AutoComplete } from '@flyksoft/design/components';

const GiftCardDetail = ({ onCancel }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 3 }}>
      <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
        Gift card payment
      </Typography>
      <Box>
        <Typography sx={{ fontSize: '14px', fontWeight: '500', mb: 1 }}>
          Search gift cards
        </Typography>
        <AutoComplete option={[]} />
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
      </Grid>
    </Box>
  );
};

export default GiftCardDetail;
