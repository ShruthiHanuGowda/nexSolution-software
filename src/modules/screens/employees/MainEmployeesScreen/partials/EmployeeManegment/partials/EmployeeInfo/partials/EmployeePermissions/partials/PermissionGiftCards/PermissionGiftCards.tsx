import React from 'react';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

type PermissionGiftCardsType = {
  perms: { manageGiftCards: boolean };
  setEmployeePermission: any;
};

export const PermissionGiftCards: React.FC<PermissionGiftCardsType> = (
  props
) => {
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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>Gift Cards</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          checked={props.perms.manageGiftCards}
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              manageGiftCards: !prevState.manageGiftCards,
            }));
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage gift cards
              </Body1>
            </>
          }
          subTitle=' manually create, adjust and delete gift cards. Not required to
                sell or redeem gift cards during checkout.'
        />
      </Box>
    </Box>
  );
};
