import React from 'react';

import {
  Body2,
  Box,
  Button,
  Grid,
  Hidden,
  List,
  Tab,
  Tabs,
} from '@flyksoft/design';
import { EditSvg } from '@flyksoft/icons/svg';

import { EmployeeDetails } from './partials/EmployeeDetails';
import { EmployeeUserDetails } from './partials/EmployeeDetails/partials/EmployeeDetailsSection/partials';
import { EmployeeHeader, EmployeeManegmentSideBar } from './partials';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}
function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <>{children}</>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export const EmployeeManegment = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
        display: 'flex',
        flexDirection: 'column',
        mb: 3,
      }}
    >
      <Grid
        container
        spacing={2}
        sx={{ flexDirection: { lg: 'row', xs: 'column-reverse' } }}
      >
        <Grid item lg={3.5} xs={12}>
          <EmployeeManegmentSideBar />
        </Grid>

        <Grid
          item
          lg={8.5}
          xs={12}
          sx={{ borderLeft: (theme) => `2px solid ${theme.palette.grey[300]}` }}
        >
          <Grid container>
            <Grid item xs={12}>
              <EmployeeHeader
                name='Guy Webb'
                time='Employee since November 05'
              />
            </Grid>
            <Grid item xs={12}>
              <Hidden lgDown>
                <EmployeeDetails />
              </Hidden>
              <Hidden lgUp>
                <Tabs
                  sx={{
                    px: 2.2,
                    '& button': {
                      fontSize: 14,
                    },
                  }}
                  value={value}
                  onChange={handleChange}
                  aria-label='basic tabs example'
                >
                  <Tab label='Details' {...a11yProps(0)} />
                  <Tab label='Location' {...a11yProps(1)} />
                  <Tab label='Notifications' {...a11yProps(2)} />
                  <Tab label='Permissions' {...a11yProps(3)} />
                </Tabs>
                <CustomTabPanel value={value} index={0}>
                  <Box
                    sx={{
                      backgroundColor: (theme) =>
                        theme.palette.background.paper,
                      borderRadius: (theme) => theme.spacing(3),
                      m: 2,
                      p: 2,
                      pb: 0,
                      flex: 1,
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        borderBottom: (theme) =>
                          `1px solid ${theme.palette.grey[400]}`,
                        justifyContent: 'space-between',
                        pb: 1,
                        alignItems: 'center',
                      }}
                    >
                      <Body2 fontWeight={600}>Details</Body2>
                      <Button
                        size='small'
                        sx={{
                          fontSize: 10,
                          px: 1.5,
                          py: 0.3,
                          color: (theme) =>
                            theme.palette.primary.darker + '!important',
                          borderColor: (theme) =>
                            theme.palette.grey[300] + '!important',
                          boxShadow: '0px 2px 10px 0px #E0E0E066',
                        }}
                        startIcon={<EditSvg fontSize='small' />}
                        variant='outlined'
                      >
                        Edit
                      </Button>
                    </Box>
                    <List
                      sx={{
                        '& li': {
                          pb: 4,
                          pt: 0,
                        },
                        '& p': {
                          color: (theme) => theme.palette.text.secondary,
                        },
                      }}
                    >
                      <EmployeeUserDetails
                        title='email'
                        desc='guy4747@gmail.com'
                      />
                      <EmployeeUserDetails title='User Type' desc='Normal' />
                      <EmployeeUserDetails
                        title='Is service provider'
                        desc='Yes'
                      />
                      <EmployeeUserDetails
                        title='Online booking direct link'
                        desc='http://booking.Flyksoft.com/123456?Staffid=1'
                      />
                    </List>
                  </Box>
                </CustomTabPanel>
              </Hidden>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};
