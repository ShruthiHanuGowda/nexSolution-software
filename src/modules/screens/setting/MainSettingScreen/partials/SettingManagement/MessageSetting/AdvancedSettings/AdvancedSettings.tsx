import { useState } from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/system';

import { Body2, Box, Grid } from '@flyksoft/design/components';
import { FormControlLabel, Switch } from '@flyksoft/design/components/importer';

import { MessageSettingSidebar } from '../MessageSettingSidebar/MessageSettingSidebar';

const AdvancedSettings = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const theme = useTheme();
  const [showEmployeeName, setShowEmployeeName] = useState(false);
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
          <Grid
            container
            direction={'column'}
            mt={4}
            ml={4}
            sx={{ justifyContent: 'space-between' }}
          >
            <Grid item>
              <Body2 fontSize={20} fontWeight={600}>
                Advanced Settings
              </Body2>
            </Grid>
            <Grid item>
              <Grid
                container
                p={2}
                lg={8}
                sx={{
                  borderRadius: (theme: any) => theme.spacing(2.5),
                  border: (theme: any) =>
                    `2px solid ${theme.palette.grey[200]}`,
                  backgroundColor: (theme: any) =>
                    theme.palette.background.paper,
                  width: '550px',
                  [theme.breakpoints.down('sm')]: {
                    width: 'auto',
                  },
                }}
                direction='column'
                mt={4}
                mb={2}
                py={4}
                px={4}
              >
                <Grid container direction='column'>
                  <Grid item>
                    <Body2 mb={4} fontSize={20} fontWeight={600}>
                      Always Show Employee Name in Notifications
                    </Body2>
                  </Grid>
                  <Grid item mb={2}>
                    <Body2
                      sx={{ color: '#808080' }}
                      fontSize={14}
                      fontWeight={500}
                    >
                      When an appointment is booked without requesting a
                      specific employee, the name of the employee member will
                      not be included in messages to the customer such as
                      reminders or booking confirmations
                    </Body2>
                  </Grid>
                  <Body2
                    fontWeight={500}
                    fontSize={14}
                    sx={{ color: '#808080' }}
                  >
                    Enable this setting if the employee name should always be
                    included in automated messages
                  </Body2>
                  <Box
                    mt={2}
                    sx={{
                      display: 'flex',
                      justifyContent: 'start',
                      flexDirection: 'row',
                    }}
                  >
                    <FormControlLabel
                      sx={{
                        '& .MuiTypography-root': {
                          fontSize: '16px',
                          fontWeight: 500,
                        },
                      }}
                      control={
                        <Switch
                          defaultChecked={true}
                          sx={{ mr: 2 }}
                          size='medium'
                          checked={showEmployeeName}
                          onChange={() =>
                            setShowEmployeeName(!showEmployeeName)
                          }
                        />
                      }
                      label='Always show employee name'
                    />
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default AdvancedSettings;