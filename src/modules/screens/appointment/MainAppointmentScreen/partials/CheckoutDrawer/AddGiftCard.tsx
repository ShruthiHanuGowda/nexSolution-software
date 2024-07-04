import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Button, Typography } from '@mui/material';
import { useAddGiftCardToInvoice } from 'apis/Invoice/invoiceApi';

import { InputText } from '@flyksoft/design/components';

const AddGiftCard = ({ onClose, invoiceId }) => {
  const [giftNumber, setGiftNumber] = useState();
  const createGiftCart = useAddGiftCardToInvoice(invoiceId);

  const { t } = useTranslation();

  const handleAdd = () => {
    createGiftCart.mutate(giftNumber, {
      onSuccess: () => {
        onClose();
      },
    });
    onClose();
  };
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', p: 3, gap: 1 }}>
      <Typography
        sx={{
          fontSize: '14px',
          fontWeight: 600,
        }}
      >
        {t('Gift Card')}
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
        placeholder={t('Enter the gift card number')}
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
        <Button sx={{ px: 4 }} variant='contained' onClick={handleAdd}>
          Add
        </Button>
      </Box>
    </Box>
  );
};

export default AddGiftCard;
