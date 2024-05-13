import { useState } from 'react';
import { Box, Button, Typography } from '@mui/material';

import { InputText } from '@flyksoft/design/components';

const AddGiftCard = ({ onClose }) => {
  const [giftNumber, setGiftNumber] = useState();
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', p: 3, gap: 1 }}>
      <Typography
        sx={{
          fontSize: '14px',
          fontWeight: 600,
        }}
      >
        Gift Card
      </Typography>
      <InputText
        sx={{
          '& .MuiInputBase-root': {
            height: '40px',
          },
          '& .MuiInputBase-input::placeholder': {
            fontWeight: '600',
            fontSize: '14px',
          },
        }}
        placeholder='Enter the gift card number'
        value={giftNumber}
        onChange={(e) => setGiftNumber(e.target.value)}
      />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          gap: 2,
          py: 4,
          width: '100%',
          backgroundColor: 'white',
          position: 'sticky',
          bottom: 0,
        }}
      >
        <Button onClick={() => onClose()} variant='outlined'>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          //   onClick={handleBook}
        >
          Add
        </Button>
      </Box>
    </Box>
  );
};

export default AddGiftCard;
