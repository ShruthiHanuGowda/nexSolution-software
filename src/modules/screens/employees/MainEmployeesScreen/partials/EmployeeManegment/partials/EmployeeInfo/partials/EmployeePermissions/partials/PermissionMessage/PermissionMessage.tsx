import React, { useEffect, useState } from 'react';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

type PermisssionMessageType = {
  sendMessages: boolean;
  viewAllConversations: boolean;
  viewIndividualConversations: boolean;
};

export const PermissionMessage: React.FC<PermisssionMessageType> = ({
  perms,
}) => {
  const [sendMessages, setSendMessages] = useState(false);
  const [viewAllConversations, setViewAllConversations] = useState(false);
  const [viewIndividualConversations, setViewIndividualConversations] =
    useState(false);

  useEffect(() => {
    setSendMessages(perms?.sendMessages);
    setViewAllConversations(perms?.viewAllConversations);
    setViewIndividualConversations(perms?.viewAllConversations);
  }, [perms]);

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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>Message</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          checked={true}
          onChange={() => console.log()}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view individual sales on calendar
              </Body1>
            </>
          }
          subTitle='Turn off this setting if you don’t want to collect credit cards
                for services booked with this employee online.'
        />
        <SwitchChangerLongType
          checked={true}
          onChange={() => console.log()}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view all conversations
              </Body1>
            </>
          }
          subTitle='Viewing only. Grants access to the message screen, does not
                allow sending messages.'
        />
        <SwitchChangerLongType
          checked={true}
          onChange={() => console.log('')}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>Can send messages</Body1>
            </>
          }
          subTitle='Send message to clients in the conversations that are visible to
                this person.'
        />
      </Box>
    </Box>
  );
};
