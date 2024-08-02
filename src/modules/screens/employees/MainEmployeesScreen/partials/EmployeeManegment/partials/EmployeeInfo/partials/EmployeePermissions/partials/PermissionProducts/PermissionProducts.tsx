
import { useTranslation } from 'react-i18next';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { useAtom } from 'jotai';
import { employeePermissionsAtom } from '../../EmployeePermissions';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';


export const PermissionProducts = ({
  props,
  employee
}:{
  props:{ manageProducts: boolean; managePurchaseOrders: boolean },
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
      }}
    >
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>{t('Products')}</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          checked={props.manageProducts}
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              manageProducts: e.target.checked,
            }));
            updateEmployeePermissions({
              ...employeePermissions,
              manageProducts: e.target.checked
            });
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can manage products')}
              </Body1>
            </>
          }
          subTitle={t(
            'Create, change, delete products. Allows manual inventory changes. Not required to add products during checkout.'
          )}
        />
        <SwitchChangerLongType
          checked={props.managePurchaseOrders}
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              managePurchaseOrders: e.target.checked,
            }));

            updateEmployeePermissions({
              ...employeePermissions,
              managePurchaseOrders: e.target.checked
            });
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can manage purchase orders')}
              </Body1>
            </>
          }
          subTitle={t('Create, edit, and receive purchase orders.')}
        />
      </Box>
    </Box>
  );
};
