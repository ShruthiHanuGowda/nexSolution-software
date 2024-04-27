import React, { useEffect, useState } from 'react';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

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
        mx: { xs: 2 },
        p: { lg: 4, xs: 2 },
        pb: 0,
      }}
    >
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>Time Clock</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view time clock screen
              </Body1>
            </>
          }
          subTitle='   Grants access to the time clock screen. Allows clocking in my
                any device where this user is logged in. Note that this
                permission is not requited to clock in staff can still clock in
                using their pin underanother user account where the time clock
                screen is visible.'
        />

        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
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
