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
        p: 4,
        pb: 0,
      }}
    >
      <Subtitle2 sx={{ pb: 4 }}>Sales</Subtitle2>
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
              checked={viewIndividualSales}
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
            <Switch checked={viewListOfOwnSales} sx={{ mr: 3 }} size='medium' />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>Can view all sales </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Viewing only. Grants access to the sales screen, does not allow
                modifying of sales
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
              checked={refundPayments}
              defaultChecked={true}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can start a checkout and modify sales
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Take payments, reopen closed sales, make change to services and
                products in a sale, etc.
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
              checked={sellNonRetailProducts}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can sell non-retail products
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Add products from “non-retail” categories during checkout. Can
                be helpful for tracking internal product usage (professional-use
                items).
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
            <Switch checked={viewAllSales} sx={{ mr: 3 }} size='medium' />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can create and change own time blocks
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Add, change, and remove time blocks on other people’s calendar.{' '}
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
              checked={startCheckoutAndModifySales}
              sx={{ mr: 3 }}
              size='medium'
            />
          }
          label={
            <>
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>Can refund payments</Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Applies only to credit cards collected via Flyksoft Pay.{' '}
              </Body2>
            </>
          }
        />
      </Box>
    </Box>
  );
};
