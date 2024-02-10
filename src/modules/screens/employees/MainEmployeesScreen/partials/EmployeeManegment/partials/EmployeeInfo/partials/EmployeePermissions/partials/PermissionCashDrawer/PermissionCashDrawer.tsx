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

type PermissionCashDrawerProps = {
  manageCashDrawer: boolean;
};

export const PermissionCashDrawer: React.FC<PermissionCashDrawerProps> = ({
  perms,
}) => {
  const [manageCashDrawer, setManageCashDrawer] = useState(false);
  useEffect(() => {
    setManageCashDrawer(perms?.manageCashDrawer);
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
      <Subtitle2 sx={{ pb: 4 }}>Cash Drawer</Subtitle2>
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
            <Switch checked={manageCashDrawer} sx={{ mr: 3 }} size='medium' />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage cash drawer
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Grants accepts to the cash drawer screen. perform counts and add
                manual pay-ins and pay-outs.
              </Body2>
            </>
          }
        />
      </Box>
    </Box>
  );
};
