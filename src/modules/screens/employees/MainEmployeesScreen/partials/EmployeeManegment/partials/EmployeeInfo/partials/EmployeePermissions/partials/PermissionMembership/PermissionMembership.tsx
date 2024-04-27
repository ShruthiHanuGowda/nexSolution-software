import React, { useEffect, useState } from 'react';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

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
        mx: { xs: 2 },
        p: { lg: 4, xs: 2 },
        pb: 0,
      }}
    >
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>Membership</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          checked={true}
          onChange={() => console.log('')}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage memberships
              </Body1>
            </>
          }
          subTitle='Start, change, and cancel client memberships.
'
        />
        <SwitchChangerLongType
          checked={true}
          onChange={() => console.log('')}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage membership setups
              </Body1>
            </>
          }
          subTitle='Create and modify memberships setup via the settings screen.'
        />
      </Box>
    </Box>
  );
};
