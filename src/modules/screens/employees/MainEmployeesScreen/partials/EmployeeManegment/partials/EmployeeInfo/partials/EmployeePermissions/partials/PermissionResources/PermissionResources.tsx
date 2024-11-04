
import { useTranslation } from 'react-i18next';

import { Body1, Box, Subtitle2 } from '@flyksoft/design';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';
import { useAtom } from 'jotai';
import { useState } from 'react';
import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { employeePermissionsAtom } from '../../EmployeePermissions';


export const PermissionResources = ({
  props,
  employee
}: {
  props: { manageResources: boolean; viewResourcesOnCalendar: boolean },
  employee: string
}) => {

  const [employeePermissions, setEmployeePermission] = useAtom(employeePermissionsAtom);

  const {
    updateEmployeePermissions,
  } = useGetUpdateEmployeePermissions(employee);
  const [toggleSelect, setToggleSelect] = useState(false);
  const [dropDown, setDropDown] = useState(false)
  const { t } = useTranslation();

  const handleAllPermission = () => {
    const newToggleSelect = !toggleSelect
    console.log("newToggleSelect", newToggleSelect)
    setToggleSelect(newToggleSelect)

    setEmployeePermission((prevState) => ({
      ...prevState,
      manageResources: newToggleSelect,
      viewResourcesOnCalendar: newToggleSelect,
    }));

    updateEmployeePermissions({
      ...employeePermissions,
      manageResources: newToggleSelect,
      viewResourcesOnCalendar: newToggleSelect,
    });
  }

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
        <Subtitle2 sx={{ pb: { lg: 1, xs: 2 }, flexGrow: 1 }}>{t('Resources')}</Subtitle2>
        <SwitchChangerLongType
          checked={toggleSelect}
          onChange={handleAllPermission}
          label={""}
          subTitle={""}
        />
        <KeyboardArrowDownIcon style={{ cursor: 'pointer' }} onClick={() => setDropDown(!dropDown)} />
      </div>
      {
        dropDown && <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                manageResources: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                manageResources: e.target.checked
              });
            }}
            checked={props.manageResources}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can manage resources')}
                </Body1>
              </>
            }
            subTitle={t(
              'Create and modify resources and resource group via the settings screen.'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                viewResourcesOnCalendar: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                viewResourcesOnCalendar: e.target.checked
              });
            }}
            checked={props.viewResourcesOnCalendar}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can view resources on calendar')}
                </Body1>
              </>
            }
            subTitle={t(
              'View resources such as rooms or chairs as separate columns on the calendar.'
            )}
          />
        </Box>}
    </Box>
  );
};
