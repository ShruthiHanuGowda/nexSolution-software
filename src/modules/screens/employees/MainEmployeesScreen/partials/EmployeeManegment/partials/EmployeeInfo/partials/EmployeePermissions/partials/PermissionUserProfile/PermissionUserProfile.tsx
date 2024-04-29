import React from 'react';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
type PermissionUserProfileType = {
  perms: {
    changeOwnServiceAssignments: boolean;
    changeOwnWorkSchedule: boolean;
    viewOwnDailyOrWeeklyTotals: boolean;
  };
  setEmployeePermission: any;
};

export const PermissionUserProfile: React.FC<PermissionUserProfileType> = (
  props
) => {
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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>User Profile</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              changeOwnWorkSchedule: !prevState.changeOwnWorkSchedule,
            }));
          }}
          checked={props.perms.changeOwnWorkSchedule}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can change own work schedule
              </Body1>
            </>
          }
          subTitle=' Set modify and override work schedule via their User Profile
                menu.'
        />
        <SwitchChangerLongType
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              changeOwnServiceAssignments:
                !prevState.changeOwnServiceAssignments,
            }));
          }}
          checked={props.perms.changeOwnServiceAssignments}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can change own service assignments
              </Body1>
            </>
          }
          subTitle='Assign/unassign themselves to services via their User Profile
                menu. Grants of their own default service prices and durations.'
        />

        <SwitchChangerLongType
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              viewOwnDailyOrWeeklyTotals: !prevState.viewOwnDailyOrWeeklyTotals,
            }));
          }}
          checked={props.perms.viewOwnDailyOrWeeklyTotals}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view own daily/weekly totals
              </Body1>
            </>
          }
          subTitle=' Grants access to Daily Totals and Weekly Totals(i.e. number of
                services, service tips, etc) from the mobile app menu.'
        />
      </Box>
    </Box>
  );
};
