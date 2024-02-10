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

type PermissionMembershipProps = {
  manageMembershipSetups: boolean;
  manageMemberships: boolean;
};

export const PermissionMembership: React.FC<PermissionMembershipProps> = ({
  perms,
}) => {
  const [manageMembershipSetups, setManageMembershipSetups] = useState(false);
  const [manageMemberships, setManageMemberships] = useState(false);
  useEffect(() => {
    setManageMembershipSetups(perms?.manageMembershipSetups);
    setManageMemberships(perms?.manageMemberships);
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
      <Subtitle2 sx={{ pb: 4 }}>Membership</Subtitle2>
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
            <Switch checked={manageMemberships} sx={{ mr: 3 }} size='medium' />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage memberships
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Start, change, and cancel client memberships.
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
              checked={manageMembershipSetups}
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
