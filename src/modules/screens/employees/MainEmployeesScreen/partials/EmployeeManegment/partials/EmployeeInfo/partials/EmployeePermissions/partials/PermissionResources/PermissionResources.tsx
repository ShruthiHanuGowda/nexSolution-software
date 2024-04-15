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
        p: 4,
        pb: 0,
      }}
    >
      <Subtitle2 sx={{ pb: 4 }}>Resources</Subtitle2>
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
            <Switch checked={manageResources} sx={{ mr: 3 }} size='medium' />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage resources
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Create and modify resources and resource group via the settings
                screen.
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
              checked={viewResourcesOnCalendar}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view resources on calendar
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                View resources such as rooms or chairs as separate columns on
                the calendar.
              </Body2>
            </>
          }
        />
      </Box>
    </Box>
  );
};
