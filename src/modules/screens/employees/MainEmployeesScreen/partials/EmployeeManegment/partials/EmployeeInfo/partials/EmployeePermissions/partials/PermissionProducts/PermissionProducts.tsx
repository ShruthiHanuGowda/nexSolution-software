import React from 'react';
import { useTranslation } from 'react-i18next';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';

type PermissionProductType = {
  perms: { manageProducts: boolean; managePurchaseOrders: boolean };
  setEmployeePermission: any;
};

export const PermissionProducts: React.FC<PermissionProductType> = (props) => {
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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>{t('Products')}</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          checked={props.perms.manageProducts}
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              manageProducts: !prevState.manageProducts,
            }));
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can manage products')}
              </Body1>
            </>
          }
          subTitle={t(
            'Create, change, delete products. Allows manual inventory changes. Not required to add products during checkout.'
          )}
        />
        <SwitchChangerLongType
          checked={props.perms.managePurchaseOrders}
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              managePurchaseOrders: !prevState.managePurchaseOrders,
            }));
          }}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can manage purchase orders')}
              </Body1>
            </>
          }
          subTitle={t('Create, edit, and receive purchase orders.')}
        />
      </Box>
    </Box>
  );
};
