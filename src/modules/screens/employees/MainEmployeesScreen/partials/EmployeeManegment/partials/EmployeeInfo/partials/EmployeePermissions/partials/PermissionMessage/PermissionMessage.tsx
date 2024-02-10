import React, { useState, useEffect } from 'react';
import {
  Body1,
  Body2,
  Box,
  Divider,
  FormControlLabel,
  Subtitle2,
  Switch,
} from '@flyksoft/design';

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
        p: 4,
      }}
    >
      <Subtitle2 sx={{ pb: 4 }}>message</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              checked={viewIndividualConversations}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view individual sales on calendar
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Turn off this setting if you don’t want to collect credit cards
                for services booked with this employee online.
              </Body2>
            </>
          }
        />
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch
              checked={viewAllConversations}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view all conversations
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Viewing only. Grants access to the message screen, does not
                allow sending messages.
              </Body2>
            </>
          }
        />
        <FormControlLabel
          sx={{
            alignItems: 'start',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch checked={sendMessages} sx={{ mr: 3 }} size='medium' />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>Can send messages</Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Send message to clients in the conversations that are visible to
                this person.
              </Body2>
            </>
          }
        />
      </Box>
    </Box>
  );
};
