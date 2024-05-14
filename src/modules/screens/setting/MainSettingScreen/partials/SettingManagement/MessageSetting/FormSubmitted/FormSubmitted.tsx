import { useState } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';
import {
  Box,
  Grid,
  Body2,
} from '@flyksoft/design/components';
import { MessageSettingSidebar } from '../MessageSettingSidebar/MessageSettingSidebar';
import { Send } from './partials/Send/Send';
import { InternalNotificationDrawer } from './partials/Send/partials/InternalNotificationDrawer';

export const FormSubmitted = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [internalDrawer, setInternalDrawer] = useState(false)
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
            <MessageSettingSidebar />
          </Grid>
        )}
        <Grid item xl={9.3} lg={8.5} md={9} sm={12} xs={12}>
          <Grid container direction={"column"} mt={2} ml={2} sx={{ justifyContent: "space-between" }}>
            <Grid item>
              <Body2 fontSize={20} fontWeight={600}>
                Form Submitted
              </Body2>
            </Grid>
            <Grid item mt={2}>
              <Body2 fontWeight={600} fontSize={16} sx={{
                color: '#808080'
              }}>
                Send internal emails when a form gets submitted.
              </Body2>
            </Grid>
            <Grid mt={4} item
              sx={{
                borderRadius: (theme: any) => theme.spacing(2.5),
                border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
                backgroundColor: (theme: any) => theme.palette.background.paper,
                width: '700px',
                [theme.breakpoints.down('sm')]: {
                  width: 'auto',
                },
                display: 'flex',
                alignItems: 'center'
              }}
              p={3}
            >
              <Box sx={{
                backgroundColor: '#5546A0',
                borderRadius: '5rem',
                width: '1rem',
                height: '1rem'
              }} mr={2}>
              </Box>
              <Body2 fontWeight={600} fontSize={16}>
                Form was submitted
              </Body2>
            </Grid>
            <Send InternalNotifClick={() => setInternalDrawer(true)} />
          </Grid>
          <InternalNotificationDrawer
            open={internalDrawer}
            onClose={() => setInternalDrawer(false)}
          />
        </Grid>
      </Grid>
    </>
  );
};
