import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import useMediaQuery from '@mui/material/useMediaQuery';
import { OnlineBookingSidebar } from '../OnlineBookingSidebar/OnlineBookingSidebar';
import { useTheme } from '@mui/system';
import { OnlineBooking } from './partials/OnlineBooking/OnlineBooking';

export const SetupIntegration = () => {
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
            <OnlineBookingSidebar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
          <Grid item mt={4}>
            <Body2 fontWeight={600} fontSize={20}>
              Setup & Integration
            </Body2>
            <Body2 mt={2} fontSize={16} fontWeight={600} sx={{
              color: '#808080'
            }}>
              Online booking setup, booking links, and website integration.
            </Body2>
          </Grid>
          <Grid item>
            <OnlineBooking />
          </Grid>
        </Grid>
      </Grid >
    </>
  );
};
