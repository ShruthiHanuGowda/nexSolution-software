import React, { useEffect, useState } from 'react';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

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
        mx: { xs: 2 },
        p: {lg: 4 , xs: 2},
        pb: 0,
      }}
    >
      <Subtitle2 sx={{ pb: {lg: 4 , xs: 2} }}>Setting</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage employees
              </Body1>
            </>
          }
          subTitle='Add employee, change work hours and service assignments etc.
                Does not grant access to the permissions, and compensation tabs.'
        />
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage service settings
              </Body1>
            </>
          }
          subTitle='Create, and change services online booking service setting, etc.'
        />
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage payments accounts
              </Body1>
            </>
          }
          subTitle='Grant access to the Payments Accounts tab to review payouts etc.'
        />
      </Box>
    </Box>
  );
};
