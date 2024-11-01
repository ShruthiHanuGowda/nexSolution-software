import { useTranslation } from 'react-i18next';

import { Body1, Box, Subtitle2 } from '@flyksoft/design';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';
import { useAtom } from 'jotai';
import { useState } from 'react';
import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { employeePermissionsAtom } from '../../EmployeePermissions';


export const PermissionTimeClock = ({
  props,
  employee
}: {
  props: { manageTimeCards: boolean; viewTimeClockScrean: boolean },
  employee: string
}) => {
  const [employeePermissions, setEmployeePermission] = useAtom(employeePermissionsAtom);
  const [toggleSelect, setToggleSelect] = useState(false);
  const {
    updateEmployeePermissions,
  } = useGetUpdateEmployeePermissions(employee);
  const [dropDown, setDropDown] = useState(false)
  const { t } = useTranslation();

  
  const handleAllPermission = () => {
    const newToggleSelect = !toggleSelect
    console.log("newToggleSelect", newToggleSelect)
    setToggleSelect(newToggleSelect)

    setEmployeePermission((prevState) => ({
      ...prevState,
      manageTimeCards: newToggleSelect,
      viewTimeClockScrean: newToggleSelect,
    }));

    updateEmployeePermissions({
      ...employeePermissions,
      manageTimeCards: newToggleSelect,
      viewTimeClockScrean: newToggleSelect,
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
        <Subtitle2 sx={{ pb: { lg: 1, xs: 2 }, flexGrow: 1 }}>{t('Time Clock')}</Subtitle2>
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
                manageTimeCards: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                manageTimeCards: e.target.checked
              });
            }}
            checked={props.manageTimeCards}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can view time clock screen')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grants access to the time clock screen. Allows clocking in on any device where this user is logged in. Note that this permission is not required to clock in; staff can still clock in using their pin under another user account where the time clock screen is visible.'
            )}
          />

          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                viewTimeClockScrean: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                viewTimeClockScrean: e.target.checked
              });
            }}
            checked={props.viewTimeClockScrean}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can manage membership setups')}
                </Body1>
              </>
            }
            subTitle={t(
              'Create and modify memberships setup via the settings screen.'
            )}
          />
        </Box>}

    </Box>
  );
};
