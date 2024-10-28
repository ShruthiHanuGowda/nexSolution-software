import { Grid, useMediaQuery } from '@mui/material';
import { useAtomValue } from 'jotai';

import {
  finalCheckoutAtom,
  FinalCheckoutDrawer,
} from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/FinalCheckoutDrawer';
import {
  PaymentDrawer,
  paymentDrawerAtom,
} from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/PaymentDrawer';
import {
  SingleCheckoutDrawer,
  singleCheckoutDrawerAtom,
} from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/SingleCheckoutDrawer';
import {
  CheckoutDrawerReopen,
  checkoutReopenDrawerAtom,
} from '@flyksoft/modules/screens/appointment/MainAppointmentScreen/partials/WaitListDrawer/CheckoutDrawerReopen';


import {
  FilterInvoicesDrawer,
  filterInvoicesDrawerAtom,
} from './partials/FilterInvoicesDrawer';
import Page from './partials/Page';

const PaymentCheckoutInvoicesCopy = () => {
  const openFilter = useAtomValue(filterInvoicesDrawerAtom);
  const finalCheckout = useAtomValue(finalCheckoutAtom);
  const paymentDrawer = useAtomValue(paymentDrawerAtom);
  const checkoutReopenDrawer = useAtomValue(checkoutReopenDrawerAtom);

  const singleCheckoutDrawer = useAtomValue(singleCheckoutDrawerAtom);

  const matches = useMediaQuery('(min-width:900px)');
  return (
    <>
      <Grid
        container
        sx={{
          // border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          // borderRadius: (theme: any) => theme.spacing(4.5),
          // boxShadow: (theme: any) => theme.shadows[11],
          // backgroundColor: (theme: any) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: "auto",
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        {/* {matches && (
          // <Grid item xl={2.5} lg={3} md={3}>
          //   <PaymentCheckoutSidebar />
          // </Grid>
          <></>
        )} */}
        {/* {
          matches && (
            <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2} mb={5}>
              <Page />
            </Grid>
          )
        } */}

        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2} mb={5}
          style={{ flexBasis: '100%', flexGrow: 0, maxWidth: '100%' }}
        >
          <Page />
        </Grid>

      </Grid>
      {openFilter && <FilterInvoicesDrawer />}
      {finalCheckout && <FinalCheckoutDrawer />}
      {singleCheckoutDrawer && <SingleCheckoutDrawer />}
      {checkoutReopenDrawer && <CheckoutDrawerReopen />}

      {paymentDrawer && <PaymentDrawer />}
    </>
  );
};

export default PaymentCheckoutInvoicesCopy;
