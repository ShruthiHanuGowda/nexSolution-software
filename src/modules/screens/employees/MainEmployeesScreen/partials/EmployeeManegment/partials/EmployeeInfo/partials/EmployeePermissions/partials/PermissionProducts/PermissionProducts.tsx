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
        p: 4,
      }}
    >
      <Subtitle2 sx={{ pb: 4 }}>Products</Subtitle2>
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
            <Switch checked={manageProducts} sx={{ mr: 3 }} size='medium' />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>Can manage products</Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Create, change, delete products. Allows manual inventory
                changes. Not required to add products during checkout.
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
              checked={managePurchaseOrders}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can manage purchase orders
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Create, edit, and receive purchase orders.
              </Body2>
            </>
          }
        />
      </Box>
    </Box>
  );
};
