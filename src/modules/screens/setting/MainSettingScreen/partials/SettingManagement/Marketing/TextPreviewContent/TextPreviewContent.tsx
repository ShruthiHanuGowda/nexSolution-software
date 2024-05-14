import useMediaQuery from '@mui/material/useMediaQuery';
import { MarketingSidebar } from '../MarketingSidebar/MarketingSidebar';
import { useTheme } from '@mui/system';
import {
  Button,
  Box,
  Grid,
  Body2
} from '@flyksoft/design/components';
import { useNavigate } from 'react-router';
import { Message } from '@flyksoft/modules/Components/Message/Message';
import { ROUTES } from '@flyksoft/routes/router';

export const TextPreviewContent = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const navigate = useNavigate();
  return (
    <>
      <Grid
        container
        sx={{
          backgroundColor: (theme: any) => theme.palette.grey[100],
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
          <Grid
            p={2}
            mt={2}
            my={5}
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.background.paper,
              width: '700px',
            }}
            container>
            <Grid item>
              <Body2 fontSize={20} fontWeight={600}>
                Content
              </Body2>
              <Body2 sx={{
                color: '#808080'
              }} mt={3} fontSize={13} fontWeight={500}>
                Text Message
              </Body2>
            </Grid>
            <Grid item lg={12} gap={2} mt={2}>
              <Message text={"You're all set! You have an appointment at test today, March 16 at 10:45 AM. Click here to reschedule or cancel: https://flyksoft.com/vr549"} />
            </Grid>
            <Grid
              item
              lg={12}
              sx={{
                width: 'auto',
              }}
              direction='column'
            >
              <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
                <Button variant='outlined' onClick={() => navigate(-1)}>
                  Back
                </Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                  onClick={() => navigate(ROUTES.SETTING_MARKETING_CAMPAIGN_TABLE.main.href)}
                >
                  Next
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
