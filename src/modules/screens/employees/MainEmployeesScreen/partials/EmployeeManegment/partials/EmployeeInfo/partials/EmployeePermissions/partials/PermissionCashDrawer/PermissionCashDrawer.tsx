import { useTranslation } from 'react-i18next';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { useAtom } from 'jotai';
import { employeePermissionsAtom } from '../../EmployeePermissions';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';


export const PermissionCashDrawer = ({
  props,
  employee
}:{
  props:{ manageCashDrawer: boolean },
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
        my: { lg: 2, xs: 1 },
        mx: { xs: 2 },
        p: { lg: 4, xs: 2 },
        pb: 0,
      }}
    >
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>{t('Cash Drawer')}</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          checked={props.manageCashDrawer}
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              manageCashDrawer: e.target.checked,
            }));
            updateEmployeePermissions({
              ...employeePermissions,
              manageCashDrawer: e.target.checked
            });
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can manage cash drawer')}
              </Body1>
            </>
          }
          subTitle={t(
            'Grants access to the cash drawer screen. Perform counts and add manual pay-ins and pay-outs.'
          )}
        />
      </Box>
    </Box>
  );
};
