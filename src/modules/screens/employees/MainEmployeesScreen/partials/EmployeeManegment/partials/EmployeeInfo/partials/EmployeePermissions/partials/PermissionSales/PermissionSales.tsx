import React from 'react';
import { useTranslation } from 'react-i18next';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
type PermissionSalseType = {
  perms: {
    refundPayments: boolean;
    sellNonRetailProducts: boolean;
    startCheckoutAndModifySales: boolean;
    viewAllSales: boolean;
    viewIndividualSales: boolean;
    viewListOfOwnSales: boolean;
  };
  setEmployeePermission: any;
};

export const PermissionSales: React.FC<PermissionSalseType> = (props) => {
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
      <Subtitle2 sx={{ pb: { lg: 4, xs: 2 } }}>{t('Sales')}</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              viewIndividualSales: !prevState.viewIndividualSales,
            }));
          }}
          checked={props.perms.viewIndividualSales}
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
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              viewAllSales: !prevState.viewAllSales,
            }));
          }}
          checked={props.perms.viewAllSales}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can view all sales')}{' '}
              </Body1>
            </>
          }
          subTitle={t(
            'Viewing only. Grants access to the sales screen, does not allow modifying of sales'
          )}
        />
        <SwitchChangerLongType
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              startCheckoutAndModifySales:
                !prevState.startCheckoutAndModifySales,
            }));
          }}
          checked={props.perms.startCheckoutAndModifySales}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can start a checkout and modify sales')}
              </Body1>
            </>
          }
          subTitle={t(
            'Take payments, reopen closed sales, make change to services and products in a sale, etc.'
          )}
        />
        <SwitchChangerLongType
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              sellNonRetailProducts: !prevState.sellNonRetailProducts,
            }));
          }}
          checked={props.perms.sellNonRetailProducts}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can sell non-retail products')}
              </Body1>
            </>
          }
          subTitle={t(
            'Add products from “non-retail” categories during checkout. Can be helpful for tracking internal product usage (professional-use items).'
          )}
        />
        <SwitchChangerLongType
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              viewListOfOwnSales: !prevState.viewListOfOwnSales,
            }));
          }}
          checked={props.perms.viewListOfOwnSales}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can create and change own time blocks')}
              </Body1>
            </>
          }
          subTitle={t(
            'Add, change, and remove time blocks on other people’s calendar.'
          )}
        />
        <SwitchChangerLongType
          onChange={() => {
            props.setEmployeePermission((prevState) => ({
              ...prevState,
              refundPayments: !prevState.refundPayments,
            }));
          }}
          checked={props.perms.refundPayments}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                {t('Can refund payments')}
              </Body1>
            </>
          }
          subTitle={t(
            'Applies only to credit cards collected via Flyksoft Pay.'
          )}
        />
      </Box>
    </Box>
  );
};
