import React from 'react';
import { useTranslation } from 'react-i18next';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

type PermissionSettingType = {
  perms: {
    manageEmployees: boolean;
    managePaymentsAccounts: boolean;
    manageServiceSettings: boolean;
  };
  setEmployeePermission: any;
};

export const PermissionSetting: React.FC<PermissionSettingType> = (props) => {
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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>{t('Setting')}</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              manageEmployees: !prevState.manageEmployees,
            }));
          }}
          checked={props.perms.manageEmployees}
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
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              manageServiceSettings: !prevState.manageServiceSettings,
            }));
          }}
          checked={props.perms.manageServiceSettings}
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
          onChange={() => {
            props.perms.managePaymentsAccounts;
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              managePaymentsAccounts: !prevState.managePaymentsAccounts,
            }));
          }}
          checked={props.perms.managePaymentsAccounts}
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
      </Box>
    </Box>
  );
};
