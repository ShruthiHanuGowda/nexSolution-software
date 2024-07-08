import React from 'react';
import { useTranslation } from 'react-i18next';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

type PermissionMembershipProps = {
  perms: { manageMembershipSetups: boolean; manageMemberships: boolean };
  setEmployeePermission: any;
};

export const PermissionMembership: React.FC<PermissionMembershipProps> = (
  props
) => {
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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>{t('Membership')}</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          checked={props.perms.manageMembershipSetups}
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              manageMembershipSetups: !prevState.manageMembershipSetups,
            }));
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
          checked={props.perms.manageMemberships}
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              manageMemberships: !prevState.manageMemberships,
            }));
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
      </Box>
    </Box>
  );
};
