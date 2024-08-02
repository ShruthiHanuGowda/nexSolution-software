
import { useTranslation } from 'react-i18next';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
import { useAtom } from 'jotai';
import { employeePermissionsAtom } from '../../EmployeePermissions';
import { useGetUpdateEmployeePermissions } from 'apis/Employee/EmployeeApis';



export const PermissionGiftCards = (
  {
    props,
    employee
  }:{
    props: { manageGiftCards: boolean },
    employee: string
  }
) => {

  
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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>{t('Gift Cards')}</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          checked={props.manageGiftCards}
          onChange={(e) => {
            setEmployeePermission((prevState) => ({
              ...prevState,
              manageGiftCards: e.target.checked,
            }));
            updateEmployeePermissions({
              ...employeePermissions,
              manageGiftCards: e.target.checked,
            });
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can manage gift cards')}
              </Body1>
            </>
          }
          subTitle={t(
            'manually create, adjust and delete gift cards. Not required to sell or redeem gift cards during checkout.'
          )}
        />
      </Box>
    </Box>
  );
};
