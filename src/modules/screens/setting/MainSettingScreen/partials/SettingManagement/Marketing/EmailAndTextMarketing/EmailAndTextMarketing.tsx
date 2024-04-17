import { useState } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { MarketingSidebar } from '../MarketingSidebar/MarketingSidebar';
import { useTheme } from '@mui/system';
import { NewCampaign } from './partials/NewCampaign/NewCampaign';
import { SendCampaignTo } from './partials/SendCampaignTo/SendCampaignTo';
import { DeliveryMethod } from './partials/DeliverMethod/DeliverMethod';
import { MatchCustomer } from './partials/MatchCustomer/MatchCustomer';
import {
  Button,
  Box,
  Grid
} from '@flyksoft/design/components';
import { useNavigate } from 'react-router';
import { ROUTES } from '@flyksoft/routes/router';

export const EmailAndTextMarketing = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const navigate = useNavigate();
  const [deliverMethod, setDeliverMethod] = useState('');
  const handleSaveNavigation = () => {
    if (deliverMethod === 'text') {
      navigate(ROUTES.SETTING_MARKETING_TEXT_CONTENT.main.href);
    } else navigate(ROUTES.SETTING_MARKETING_CONTENT.main.href);
  };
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
            <MarketingSidebar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12} ml={2}>
          <Grid item>
            <NewCampaign />
            <SendCampaignTo />
            <DeliveryMethod
              setDeliverMethod={setDeliverMethod}
              deliverMethod={deliverMethod}
            />
            <MatchCustomer />
            <Grid
              item
              lg={11}
              sx={{
                width: '550px',
                [theme.breakpoints.down('sm')]: {
                  width: 'auto',
                },
              }}
              direction='column'
            >
              <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
                <Button variant='outlined' onClick={() => navigate(-1)}>
                  Cancel
                </Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                  onClick={() => handleSaveNavigation()}
                >
                  Save
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
