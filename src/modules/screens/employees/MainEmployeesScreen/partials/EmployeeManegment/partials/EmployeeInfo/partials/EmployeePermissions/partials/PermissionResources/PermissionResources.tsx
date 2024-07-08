import React from 'react';
import { useTranslation } from 'react-i18next';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
type PermissionResourcesType = {
  perms: { manageResources: boolean; viewResourcesOnCalendar: boolean };
  setEmployeePermission: any;
};

export const PermissionResources: React.FC<PermissionResourcesType> = (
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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>{t('Resources')}</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              manageResources: !prevState.manageResources,
            }));
          }}
          checked={props.perms.manageResources}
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
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              viewResourcesOnCalendar: !prevState.viewResourcesOnCalendar,
            }));
          }}
          checked={props.perms.viewResourcesOnCalendar}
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
      </Box>
    </Box>
  );
};
