import React from 'react';
import { useTranslation } from 'react-i18next';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

type PermissionEmailMarketingType = {
  perms: {
    canEditCampaign: boolean;
    canSendCampaign: boolean;
  };
  setEmployeePermission: any;
};

export const PermissionEmailMarketing: React.FC<
  PermissionEmailMarketingType
> = (props) => {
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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>
        {t('Email marketing')}
      </Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              canEditCampaign: !prevState.canEditCampaign,
            }));
          }}
          checked={props.perms.canEditCampaign}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can edit campaigns')}
              </Body1>
            </>
          }
          subTitle={t('Create and modify email campaigns.')}
        />
        <SwitchChangerLongType
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              canSendCampaign: !prevState.canSendCampaign,
            }));
          }}
          checked={props.perms.canSendCampaign}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can send campaigns')}
              </Body1>
            </>
          }
          subTitle={t(
            'Send email marketing campaigns or schedule them for sending.'
          )}
        />
      </Box>
    </Box>
  );
};
