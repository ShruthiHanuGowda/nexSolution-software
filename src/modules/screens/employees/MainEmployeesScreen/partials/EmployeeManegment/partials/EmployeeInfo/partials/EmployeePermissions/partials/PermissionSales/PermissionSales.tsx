import React, { useEffect, useState } from 'react';

import { Body1, Box, Divider, Subtitle2 } from '@flyksoft/design';

import { SwitchChangerLongType } from '../../../SwitchChangerLongType/SwitchChangerLongType';
type PermissionSalseType = {
  refundPayments: boolean;
  sellNonRetailProducts: boolean;
  startCheckoutAndModifySales: boolean;
  viewAllSales: boolean;
  viewIndividualSales: boolean;
  viewListOfOwnSales: boolean;
};

export const PermissionSales: React.FC<PermissionSalseType> = ({ perms }) => {
  const [refundPayments, setRefundPayments] = useState(false);
  const [sellNonRetailProducts, setSellNonRetailProducts] = useState(false);
  const [startCheckoutAndModifySales, setStartCheckoutAndModifySales] =
    useState(false);
  const [viewAllSales, setViewAllSales] = useState(false);
  const [viewIndividualSales, setViewIndividualSales] = useState(false);
  const [viewListOfOwnSales, setViewListOfOwnSales] = useState(false);

  useEffect(() => {
    setRefundPayments(perms?.refundPayments);
    setSellNonRetailProducts(perms?.sellNonRetailProducts);
    setStartCheckoutAndModifySales(perms?.startCheckoutAndModifySales);
    setViewAllSales(perms?.viewAllSales);
    setViewIndividualSales(perms?.viewIndividualSales);
    setViewListOfOwnSales(perms?.viewListOfOwnSales);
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
        pb: 0,
      }}
    >
      <Subtitle2 sx={{ pb: {lg: 4 ,xs: 2} }}>Sales</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can view individual sales on calendar
              </Body1>
            </>
          }
          subTitle=' Turn off this setting if you don’t want to collect credit cards
                for services booked with this employee online.'
        />
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>Can view all sales </Body1>
            </>
          }
          subTitle='Viewing only. Grants access to the sales screen, does not allow
                modifying of sales'
        />
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can start a checkout and modify sales
              </Body1>
            </>
          }
          subTitle=' Take payments, reopen closed sales, make change to services and
                products in a sale, etc.'
        />
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can sell non-retail products
              </Body1>
            </>
          }
          subTitle=' Add products from “non-retail” categories during checkout. Can
                be helpful for tracking internal product usage (professional-use
                items).'
        />
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can create and change own time blocks
              </Body1>
            </>
          }
          subTitle='Add, change, and remove time blocks on other people’s calendar.'
        />
        <SwitchChangerLongType
          onChange={() => console.log('sdf')}
          checked={true}
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>Can refund payments</Body1>
            </>
          }
          subTitle='Applies only to credit cards collected via Flyksoft Pay.'
        />
      </Box>
    </Box>
  );
};
