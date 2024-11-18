import { Body1, Box, Subtitle2 } from '@flyksoft/design';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';
import { useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { employeePermissionsAtom } from '../../EmployeePermissions';

export const PermissionUserProfile = ({
  props,
  employee
}: {
  props: {
    changeOwnServiceAssignments: boolean;
    changeOwnWorkSchedule: boolean;
    viewOwnDailyOrWeeklyTotals: boolean;
  },
  employee: string
}) => {
  const [employeePermissions, setEmployeePermission] = useAtom(employeePermissionsAtom);
  const [dropDown, setDropDown] = useState(false);
  const { updateEmployeePermissions } = useGetUpdateEmployeePermissions(employee);
  const { t } = useTranslation();

  // Initialize toggleSelect based on individual permissions
  const [toggleSelect, setToggleSelect] = useState(
    props.changeOwnServiceAssignments ||
    props.changeOwnWorkSchedule ||
    props.viewOwnDailyOrWeeklyTotals
  );

  // Update the main toggle based on the props received
  useEffect(() => {
    setToggleSelect(
      props.changeOwnServiceAssignments ||
      props.changeOwnWorkSchedule ||
      props.viewOwnDailyOrWeeklyTotals
    );
  }, [props]);

  const handleAllPermission = () => {
    const newToggleSelect = !toggleSelect;
    setToggleSelect(newToggleSelect);

    setEmployeePermission((prevState) => ({
      ...prevState,
      changeOwnWorkSchedule: newToggleSelect,
      changeOwnServiceAssignments: newToggleSelect,
      viewOwnDailyOrWeeklyTotals: newToggleSelect,
    }));

    updateEmployeePermissions({
      ...employeePermissions,
      changeOwnWorkSchedule: newToggleSelect,
      changeOwnServiceAssignments: newToggleSelect,
      viewOwnDailyOrWeeklyTotals: newToggleSelect,
    });
  };

  const handleIndividualPermissionChange = (permission: string, newValue: boolean) => {
    setEmployeePermission((prevState) => ({
      ...prevState,
      [permission]: newValue,
    }));

    updateEmployeePermissions({
      ...employeePermissions,
      [permission]: newValue,
    });

    // Update the main toggle based on individual permission changes
    const anyPermissionEnabled =
      props.changeOwnServiceAssignments ||
      props.changeOwnWorkSchedule ||
      props.viewOwnDailyOrWeeklyTotals ||
      newValue;

    setToggleSelect(anyPermissionEnabled);
  };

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
      <div style={{ display: "flex", alignItems: "center" }}>
        <Subtitle2 sx={{ pb: { lg: 1, xs: 2 }, flexGrow: 1 }}>{t('User Profile')}</Subtitle2>
        <SwitchChangerLongType
          checked={toggleSelect}
          onChange={handleAllPermission}
          label={""}
          subTitle={""}
        />
        <KeyboardArrowDownIcon style={{ cursor: 'pointer' }} onClick={() => setDropDown(!dropDown)} />
      </div>
      {dropDown && (
        <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
          {/* <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('changeOwnWorkSchedule', e.target.checked)}
            checked={props.changeOwnWorkSchedule}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can change own work schedule')}
              </Body1>
            }
            subTitle={t('Set modify and override work schedule via their User Profile menu.')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('changeOwnServiceAssignments', e.target.checked)}
            checked={props.changeOwnServiceAssignments}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can change own service assignments')}
              </Body1>
            }
            subTitle={t('Assign/unassign themselves to services via their User Profile menu. Grants of their own default service prices and durations.')}
          />
          <SwitchChangerLongType
            onChange={(e) => handleIndividualPermissionChange('viewOwnDailyOrWeeklyTotals', e.target.checked)}
            checked={props.viewOwnDailyOrWeeklyTotals}
            label={
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can view own daily/weekly totals')}
              </Body1>
            }
            subTitle={t('Grants access to Daily Totals and Weekly Totals (i.e. number of services, service tips, etc) from the mobile app menu.')}
          /> */}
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
      )}
    </Box>
  );
};
