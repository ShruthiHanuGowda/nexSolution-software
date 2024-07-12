import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Button, Grid, Typography } from '@mui/material';
import { usePostInvoicePay, useSendInvoice } from 'apis/Invoice/invoiceApi';

import { InputText } from '@flyksoft/design/components';

const SelfDetail = ({ onCancel, invoiceId, amountValue }) => {
  const { t } = useTranslation();
  const updateSelf = useSendInvoice(invoiceId);
  const [phone, setPhone] = useState('');
  const updatePayInfo = usePostInvoicePay(invoiceId);

  const handleSend = () => {
    updateSelf.mutateAsync(phone);
    updatePayInfo.mutate({
      // paymentMethods: { method: 'Self Checkout', amount: amountValue },
      // total: amountValue,
    });
    onCancel();
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 3 }}>
      <Typography sx={{ fontSize: '16px', fontWeight: '500' }}>
        {t('Confirm Phone Number')}
      </Typography>
      <Typography
        sx={{ fontSize: '16px', fontWeight: '500', color: '#808080' }}
      >
        {t('A text message will be sent to the following phone number')}
      </Typography>
      <Box>
        <Typography sx={{ fontSize: '14px', fontWeight: '500', mb: 1 }}>
          {t('Phone Number')}
        </Typography>
        <InputText
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          sx={{
            '& .MuiInputBase-root': {
              height: '40px',
            },
          }}
        />
      </Box>

      <Grid marginTop={2} container justifyContent='end' gap={2}>
        <Button
          mr={1}
          sx={{ width: 126 }}
          variant='outlined'
          onClick={() => onCancel()}
        >
          {t('Cancel')}
        </Button>
        <Button
          sx={{ width: 126 }}
          variant='contained'
          onClick={handleSend}
          disabled={!phone}
        >
          {t('Send')}
        </Button>
      </Grid>
    </Box>
  );
};

export default SelfDetail;
