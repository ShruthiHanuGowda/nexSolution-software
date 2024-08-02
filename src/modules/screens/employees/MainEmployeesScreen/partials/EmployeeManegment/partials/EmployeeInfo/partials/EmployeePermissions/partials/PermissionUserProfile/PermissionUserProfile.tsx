
import { useTranslation } from 'react-i18next';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { useAtom } from 'jotai';
import { employeePermissionsAtom } from '../../EmployeePermissions';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';


export const PermissionUserProfile = ({
  props,
  employee
}:{
  props:{
    changeOwnServiceAssignments: boolean;
    changeOwnWorkSchedule: boolean;
    viewOwnDailyOrWeeklyTotals: boolean;
  },
  employee:string
}) => {

  const [employeePermissions,setEmployeePermission] = useAtom(employeePermissionsAtom);

  const {
    updateEmployeePermissions,
  } = useGetUpdateEmployeePermissions(employee);

  const { t } = useTranslation();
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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>{t('User Profile')}</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              changeOwnWorkSchedule: e.target.checked,
            }));

            updateEmployeePermissions({
              ...employeePermissions,
              changeOwnWorkSchedule: e.target.checked
            });
          }}
          checked={props.changeOwnWorkSchedule}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can change own work schedule')}
              </Body1>
            </>
          }
          subTitle={t(
            'Set modify and override work schedule via their User Profile menu.'
          )}
        />
        <SwitchChangerLongType
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              changeOwnServiceAssignments:
                e.target.checked,
            }));
            updateEmployeePermissions({
              ...employeePermissions,
              changeOwnServiceAssignments: e.target.checked
            });
          }}
          checked={props.changeOwnServiceAssignments}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can change own service assignments')}
              </Body1>
            </>
          }
          subTitle={t(
            'Assign/unassign themselves to services via their User Profile menu. Grants of their own default service prices and durations.'
          )}
        />

        <SwitchChangerLongType
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              viewOwnDailyOrWeeklyTotals: e.target.checked,
            }));
            updateEmployeePermissions({
              ...employeePermissions,
              viewOwnDailyOrWeeklyTotals: e.target.checked
            });
          }}
          checked={props.viewOwnDailyOrWeeklyTotals}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can view own daily/weekly totals')}
              </Body1>
            </>
          }
          subTitle={t(
            'Grants access to Daily Totals and Weekly Totals (i.e. number of services, service tips, etc) from the mobile app menu.'
          )}
        />
      </Box>
    </Box>
  );
};
