import React, { useState, useEffect } from 'react';
import {
  Body1,
  Body2,
  Box,
  Divider,
  FormControlLabel,
  Subtitle2,
  Switch,
} from '@flyksoft/design';

type PermissionTimeClockProps = {
  manageTimeCards: boolean;
  viewTimeClockScrean: boolean;
};

export const PermissionTimeClock: React.FC<PermissionTimeClockProps> = ({
  perms,
}) => {
  const [manageTimeCards, setManageTimeCards] = useState(false);
  const [viewTimeClockScrean, setViewTimeClockScrean] = useState(false);

  useEffect(() => {
    setManageTimeCards(perms?.manageTimeCards);
    setViewTimeClockScrean(perms?.viewTimeClockScrean);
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
      <Subtitle2 sx={{ pb: 4 }}>Time Clock</Subtitle2>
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
            <Switch checked={manageTimeCards} sx={{ mr: 3 }} size='medium' />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view time clock screen
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Grants access to the time clock screen. Allows clocking in my
                any device where this user is logged in. Note that this
                permission is not requited to clock in staff can still clock in
                using their pin underanother user account where the time clock
                screen is visible.
              </Body2>
            </>
          }
        />
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              checked={viewTimeClockScrean}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage membership setups
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Create and modify memberships setup via the settings screen.
              </Body2>
            </>
          }
        />
      </Box>
    </Box>
  );
};
