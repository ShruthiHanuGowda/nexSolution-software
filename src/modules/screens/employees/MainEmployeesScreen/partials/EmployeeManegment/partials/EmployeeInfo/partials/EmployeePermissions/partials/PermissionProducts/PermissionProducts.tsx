import React, { useEffect, useState } from 'react';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

type PermissionProductType = {
  manageProducts: boolean;
  managePurchaseOrders: boolean;
};

export const PermissionProducts: React.FC<PermissionProductType> = ({
  perms,
}) => {
  const [manageProducts, setManageProducts] = useState(false);
  const [managePurchaseOrders, setManagePurchaseOrders] = useState(false);
  useEffect(() => {
    setManageProducts(perms?.manageProducts);
    setManagePurchaseOrders(perms?.managePurchaseOrders);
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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>Products</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          checked={true}
          onChange={() => console.log('')}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>Can manage products</Body1>
            </>
          }
          subTitle=' Create, change, delete products. Allows manual inventory
                changes. Not required to add products during checkout.'
        />
        <SwitchChangerLongType
          checked={true}
          onChange={() => console.log('')}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage purchase orders
              </Body1>
            </>
          }
          subTitle=' Create, edit, and receive purchase orders.'
        />
      </Box>
    </Box>
  );
};
