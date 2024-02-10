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

type PermissionUserProfileType = {
  changeOwnServiceAssignments: boolean;
  changeOwnWorkSchedule: boolean;
  viewOwnDailyOrWeeklyTotals: boolean;
};

export const PermissionUserProfile: React.FC<PermissionUserProfileType> = ({
  perms,
}) => {
  const [changeOwnServiceAssignments, setChangeOwnServiceAssignments] =
    useState(false);
  const [changeOwnWorkSchedule, setChangeOwnWorkSchedule] = useState(false);
  const [viewOwnDailyOrWeeklyTotals, setViewOwnDailyOrWeeklyTotals] =
    useState(false);

  useEffect(() => {
    setChangeOwnServiceAssignments(perms?.changeOwnServiceAssignments);
    setChangeOwnWorkSchedule(perms?.changeOwnWorkSchedule);
    setViewOwnDailyOrWeeklyTotals(perms?.viewOwnDailyOrWeeklyTotals);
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
      <Subtitle2 sx={{ pb: 4 }}>User Profile</Subtitle2>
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
            <Switch
              checked={changeOwnWorkSchedule}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can change own work schedule
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Set modify and override work schedule via their User Profile
                menu.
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
              checked={changeOwnServiceAssignments}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can change own service assignments
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Assign/unassign themselves to services via their User Profile
                menu. Grants of their own default service prices and durations.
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
              checked={viewOwnDailyOrWeeklyTotals}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view own daily/weekly totals
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Grants access to Daily Totals and Weekly Totals(i.e. number of
                services, service tips, etc) from the mobile app menu.
              </Body2>
            </>
          }
        />
      </Box>
    </Box>
  );
};
