import React from 'react';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
type PermissionCashDrawerProps = {
  perms: { manageCashDrawer: boolean };
  setEmployeePermission: any;
};

export const PermissionCashDrawer: React.FC<PermissionCashDrawerProps> = (
  props
) => {
  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderRadius: (theme) => theme.spacing(3),
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        boxShadow: (theme) => theme.shadows[17],
        my: { lg: 2, xs: 1 },
        mx: { xs: 2 },
        p: { lg: 4, xs: 2 },
        pb: 0,
      }}
    >
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>Cash Drawer</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          checked={props.perms.manageCashDrawer}
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              manageCashDrawer: !prevState.manageCashDrawer,
            }));
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage cash drawer
              </Body1>
            </>
          }
          subTitle='
           Grants accepts to the cash drawer screen. perform counts and add
                manual pay-ins and pay-outs.'
        />
      </Box>
    </Box>
  );
};
