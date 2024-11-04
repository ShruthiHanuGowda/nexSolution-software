
import { useTranslation } from 'react-i18next';

import { Body1, Box, Subtitle2 } from '@flyksoft/design';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';
import { useAtom } from 'jotai';
import { useState } from 'react';
import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { employeePermissionsAtom } from '../../EmployeePermissions';


export const PermissionMembership = ({
  props,
  employee
}: {
  props: { manageMembershipSetups: boolean; manageMemberships: boolean },
  employee: string

}) => {

  const [employeePermissions, setEmployeePermission] = useAtom(employeePermissionsAtom);

  const {
    updateEmployeePermissions,
  } = useGetUpdateEmployeePermissions(employee);
  const [dropDown, setDropDown] = useState(false)
  const { t } = useTranslation();
  const [toggleSelect, setToggleSelect] = useState(false);

  const handleAllPermission = () => {
    const newToggleSelect = !toggleSelect
    console.log("newToggleSelect", newToggleSelect)
    setToggleSelect(newToggleSelect)

    setEmployeePermission((prevState) => ({
      ...prevState,
      manageMembershipSetups: newToggleSelect,
      manageMemberships: newToggleSelect,
    }));

    updateEmployeePermissions({
      ...employeePermissions,
      manageMembershipSetups: newToggleSelect,
      manageMemberships: newToggleSelect,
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
        <Subtitle2 sx={{ pb: { lg: 1, xs: 2 }, flexGrow: 1 }}>{t('Membership')}</Subtitle2>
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
            checked={props.manageMembershipSetups}
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                manageMembershipSetups: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                manageMembershipSetups: e.target.checked
              });
            }}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can manage memberships')}
                </Body1>
              </>
            }
            subTitle={t('Start, change, and cancel client memberships.')}
          />
          <SwitchChangerLongType
            checked={props.manageMemberships}
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                manageMemberships: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                manageMemberships: e.target.checked
              });
            }}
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
