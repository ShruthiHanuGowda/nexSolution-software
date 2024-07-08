import React from 'react';
import { useTranslation } from 'react-i18next';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

type PermisssionMessageType = {
  perms: {
    sendMessages: boolean;
    viewAllConversations: boolean;
    viewIndividualConversations: boolean;
  };
  setEmployeePermission: any;
};

export const PermissionMessage: React.FC<PermisssionMessageType> = (props) => {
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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>{t('Message')}</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          checked={props.perms.viewIndividualConversations}
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              viewIndividualConversations:
                !prevState.viewIndividualConversations,
            }));
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can view individual sales on calendar')}
              </Body1>
            </>
          }
          subTitle={t(
            'Turn off this setting if you don’t want to collect credit cards for services booked with this employee online.'
          )}
        />
        <SwitchChangerLongType
          checked={props.perms.viewAllConversations}
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              viewAllConversations: !prevState.viewAllConversations,
            }));
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can view all conversations')}
              </Body1>
            </>
          }
          subTitle={t(
            'Viewing only. Grants access to the message screen, does not allow sending messages.'
          )}
        />
        <SwitchChangerLongType
          checked={props.perms.sendMessages}
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              sendMessages: !prevState.sendMessages,
            }));
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can send messages')}
              </Body1>
            </>
          }
          subTitle={t(
            'Send message to clients in the conversations that are visible to this person.'
          )}
        />
      </Box>
    </Box>
  );
};
