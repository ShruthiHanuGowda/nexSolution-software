import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import useMediaQuery from '@mui/material/useMediaQuery';
import { PaymentCheckoutSidebar } from '../PaymentCheckoutSidebar/PaymentCheckoutSidebar.tsx'
import { useTheme } from '@mui/system';
import { CustomPaymentMethod } from './partials/CustomePaymentMethod/CustomPaymentMethod.tsx';
import { TipButtons } from './partials/TipButtons/TipButtons.tsx';
import { TipOptions } from './partials/TipOptions/TipOptions.tsx';
import { SignatureOption } from './partials/SignatureOption/SignatureOption.tsx';
import { CheckPayments } from './partials/CheckPayments/CheckPayments.tsx';
import { EmployeeAssignment } from './partials/EmployeeAssignment/EmployeeAssignment.tsx';
import { ReceiptSetting } from './partials/ReceiptSetting/ReceiptSetting.tsx';

export const PaymentCheckoutAdvancedSetting = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();

  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {matches && (
          <Grid item xl={2.5} lg={3} md={3}>
            <PaymentCheckoutSidebar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2} mb={5}>
          <Grid item mt={4}>
            <Body2 fontWeight={600} fontSize={20}>
              Advanced Settings
            </Body2>
          </Grid>
          <Grid item mt={2}>
            <Body2 fontWeight={600} fontSize={16} sx={{
              color: '#808080'
            }}>
              Make adjustments to the checkout and more advanced settings.
            </Body2>
          </Grid>
          <CustomPaymentMethod />
          <TipButtons />
          <TipOptions />
          <SignatureOption />
          <CheckPayments />
          <EmployeeAssignment />
          <ReceiptSetting />
        </Grid>
      </Grid>
    </>
  );
};
