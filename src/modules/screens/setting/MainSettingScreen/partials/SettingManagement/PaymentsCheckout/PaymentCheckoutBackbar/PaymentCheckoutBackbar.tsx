import { Grid } from '@flyksoft/design/components/importer';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import { useEffect, useState } from 'react';
import { PaymentCheckoutSidebar } from '../PaymentCheckoutSidebar/PaymentCheckoutSidebar.tsx';
import PaymentCheckoutNewBackbar from './partials/PaymentCheckoutBackBarNew/index.tsx';
import PaymentCheckoutBackBarTable from './partials/PaymentCheckoutBackBarTable/index.tsx';

export const PaymentCheckoutBackBar = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [newBackBar, setNewBackBar] = useState(false);


  useEffect(() => {
    setNewBackBar(false)
  }, [])
  return (
    <>
      <Grid
        container
        minHeight={'100%'}
        mb={2}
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
          <Grid item xl={2} lg={2} md={3}>
            <PaymentCheckoutSidebar />
          </Grid>
        )}
        <Grid item xl={10} lg={10} md={9} sm={12} xs={12} mb={5} position={'relative'}>

          {newBackBar ?
            <>

              <Grid item mt={4}>
                <PaymentCheckoutNewBackbar setNewBackBar={setNewBackBar} />
              </Grid>
            </> :
            <>
              {/* <Grid item mt={4}>
                <Body2 fontWeight={600} fontSize={20}>
                  Backbar
                </Body2>
              </Grid> */}

              <Grid item mt={4}>
                <PaymentCheckoutBackBarTable setNewBackBar={setNewBackBar} />
              </Grid>
            </>
          }
        </Grid>
      </Grid>
    </>
  );
};