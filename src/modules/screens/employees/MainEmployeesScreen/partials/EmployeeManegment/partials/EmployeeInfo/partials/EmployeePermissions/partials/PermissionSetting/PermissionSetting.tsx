import { useTranslation } from 'react-i18next';

import { Body1, Box, Subtitle2 } from '@flyksoft/design';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';
import { useAtom } from 'jotai';
import { useState } from 'react';
import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { employeePermissionsAtom } from '../../EmployeePermissions';



export const PermissionSetting = ({
  props,
  employee
}: {
  props: {
    manageEmployees: boolean;
    managePaymentsAccounts: boolean;
    manageServiceSettings: boolean;
  },
  employee: string
}) => {

  const [employeePermissions, setEmployeePermission] = useAtom(employeePermissionsAtom);

  const {
    updateEmployeePermissions,
  } = useGetUpdateEmployeePermissions(employee);


  const [dropDown, setDropDown] = useState(false)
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
      <div style={{ display: "flex", alignItems: "center" }}>
        <Subtitle2 sx={{ pb: { lg: 4, xs: 2 }, flexGrow: 1 }}>{t('Setting')}</Subtitle2>
        <SwitchChangerLongType
          checked={false}
          onChange={() => { }}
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
                manageEmployees: e.target.checked,
              }));
              updateEmployeePermissions({
                ...employeePermissions,
                manageEmployees: e.target.checked
              });
            }}
            checked={props.manageEmployees}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can manage employees')}
                </Body1>
              </>
            }
            subTitle={t(
              'Add employee, change work hours and service assignments etc. Does not grant access to the permissions, and compensation tabs.'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                manageServiceSettings: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                manageServiceSettings: e.target.checked
              });
            }}
            checked={props.manageServiceSettings}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can manage service settings')}
                </Body1>
              </>
            }
            subTitle={t(
              'Create, and change services online booking service setting, etc.'
            )}
          />
          <SwitchChangerLongType
            onChange={(e) => {
              setEmployeePermission((prevState) => ({
                ...prevState,
                managePaymentsAccounts: e.target.checked,
              }));

              updateEmployeePermissions({
                ...employeePermissions,
                managePaymentsAccounts: e.target.checked
              });
            }}
            checked={props.managePaymentsAccounts}
            label={
              <>
                <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                  {t('Can manage payments accounts')}
                </Body1>
              </>
            }
            subTitle={t(
              'Grant access to the Payments Accounts tab to review payouts etc.'
            )}
          />
        </Box>}
    </Box>
  );
};
