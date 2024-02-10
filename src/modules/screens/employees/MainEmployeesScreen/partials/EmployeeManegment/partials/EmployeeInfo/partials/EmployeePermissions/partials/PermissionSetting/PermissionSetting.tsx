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

type PermissionSettingType = {
  manageEmployees: boolean;
  managePaymentsAccounts: boolean;
  manageServiceSettings: boolean;
};

export const PermissionSetting: React.FC<PermissionSettingType> = ({
  perms,
}) => {
  const [manageEmployees, setManageEmployees] = useState(false);
  const [managePaymentsAccounts, setManagePaymentsAccounts] = useState(false);
  const [manageServiceSettings, setManageServiceSettings] = useState(false);
  useEffect(() => {
    setManageEmployees(perms?.manageEmployees);
    setManagePaymentsAccounts(perms?.managePaymentsAccounts);
    setManageServiceSettings(perms?.manageServiceSettings);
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
      <Subtitle2 sx={{ pb: 4 }}>Setting</Subtitle2>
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
            <Switch checked={manageEmployees} sx={{ mr: 3 }} size='medium' />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage employees
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Add employee, change work hours and service assignments etc.
                Does not grant access to the permissions, and compensation tabs.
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
              checked={manageServiceSettings}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage service settings
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Create, and change services online booking service setting, etc.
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
              checked={managePaymentsAccounts}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage payments accounts
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Grant access to the Payments Accounts tab to review payouts etc.
              </Body2>
            </>
          }
        />
      </Box>
    </Box>
  );
};
