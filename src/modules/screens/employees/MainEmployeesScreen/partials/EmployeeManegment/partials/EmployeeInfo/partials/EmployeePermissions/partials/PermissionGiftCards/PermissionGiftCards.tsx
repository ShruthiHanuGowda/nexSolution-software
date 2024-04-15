import React, { useState } from 'react';
import {
  Body1,
  Body2,
  Box,
  Divider,
  FormControlLabel,
  Subtitle2,
  Switch,
} from '@flyksoft/design';
import { useEffect } from 'react';

type PermissionGiftCardsType = {
  manageGiftCards: boolean;
};

export const PermissionGiftCards: React.FC<PermissionGiftCardsType> = ({
  perms,
}) => {
  const [manageGiftCards, setManageGiftCards] = useState(false);
  useEffect(() => {
    setManageGiftCards(perms?.manageGiftCards);
  }, [perms]);
  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderRadius: (theme) => theme.spacing(3),
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        boxShadow: (theme) => theme.shadows[17],
        my: 2,
        p: 4,
        pb: 0,
      }}
    >
      <Subtitle2 sx={{ pb: 4 }}>Gift Cards</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch checked={manageGiftCards} sx={{ mr: 3 }} size='medium' />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage gift cards
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                manually create, adjust and delete gift cards. Not required to
                sell or redeem gift cards during checkout.
              </Body2>
            </>
          }
        />
      </Box>
    </Box>
  );
};
