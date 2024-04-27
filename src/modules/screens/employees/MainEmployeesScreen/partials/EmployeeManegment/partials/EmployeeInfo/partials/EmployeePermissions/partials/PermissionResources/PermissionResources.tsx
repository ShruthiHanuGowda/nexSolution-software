import React, { useEffect, useState } from 'react';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
type PermissionResourcesType = {
  manageResources: boolean;
  viewResourcesOnCalendar: boolean;
};

export const PermissionResources: React.FC<PermissionResourcesType> = ({
  perms,
}) => {
  const [manageResources, setManageResources] = useState(false);
  const [viewResourcesOnCalendar, setViewResourcesOnCalendar] = useState(false);
  useEffect(() => {
    setManageResources(perms?.manageResources);
    setViewResourcesOnCalendar(perms?.viewResourcesOnCalendar);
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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>Resources</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage resources
              </Body1>
            </>
          }
          subTitle='Create and modify resources and resource group via the settings
                screen.'
        />
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view resources on calendar
              </Body1>
            </>
          }
          subTitle=' View resources such as rooms or chairs as separate columns on
                the calendar.'
        />
      </Box>
    </Box>
  );
};
