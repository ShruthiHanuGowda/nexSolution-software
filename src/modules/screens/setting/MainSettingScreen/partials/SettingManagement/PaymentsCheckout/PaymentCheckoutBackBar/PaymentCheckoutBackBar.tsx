import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { AddSvg } from '@flyksoft/icons/index.ts';
import { Button } from '@mui/material';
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
          <Grid item xl={2.5} lg={3} md={3}>
            <PaymentCheckoutSidebar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2} mb={5} position={'relative'}>

          {newBackBar ?
            <>

              <Grid item mt={4}>
                <PaymentCheckoutNewBackbar setNewBackBar={setNewBackBar} />
              </Grid>
            </> :
            <>
              <Grid item mt={4}>
                <Body2 fontWeight={600} fontSize={20}>
                  Backbar
                </Body2>
              </Grid>
              {/* <Grid item mt={2}>
            <Body2 fontWeight={600} fontSize={16} sx={{
              color: '#808080'
            }}>
              Make adjustments to the checkout and more advanced settings.
            </Body2>
          </Grid> */}
              <Button
                sx={{
                  borderRadius: (theme) => theme.spacing(1.5),
                  p: '0 !important' as any,
                  fontSize: '14px !important',
                  position: 'absolute',
                  width: '35px',
                  height: '35px',
                  bottom: '0',
                  right: '35px'
                }}
                variant='contained'
                size='small'
                fullWidth
                onClick={() => {
                  setNewBackBar(true)
                }}

              >
                <AddSvg />
              </Button>
              <Grid item mt={4}>
                <PaymentCheckoutBackBarTable />
              </Grid>
            </>
          }
        </Grid>
      </Grid>
    </>
  );
};
