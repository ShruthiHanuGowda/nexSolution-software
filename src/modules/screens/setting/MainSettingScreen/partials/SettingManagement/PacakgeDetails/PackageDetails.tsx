import { useState } from 'react';
import { Grid, Box, Divider } from '@flyksoft/design/components/importer';
import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { AddSvg } from '@flyksoft/icons/svg';
import { AddColoredSvg } from '@flyksoft/icons/svg/common/AddColoredSvg';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@flyksoft/routes/router';
import { AddFolder } from '@flyksoft/icons/svg/common/AddFolder';
import { DropMenue } from '@flyksoft/modules/Components/DropMenue/DropMenue';
import { PackageDetailList } from './partials/PackageDetailList/PackageDetailList';
import { Avatar } from '@flyksoft/design/components/dataDisplay/Avatar/Avatar';
import { Hidden, Tab, Tabs } from '@flyksoft/design';
import { PackagePaymentList } from './partials/PackagePaymentList/PackagePaymentList';

function CustomTabPanel(props: any) {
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

export const PackagDetails = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const navigate = useNavigate();
  const [value, setValue] = useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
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
            <SideBar>
              <Grid container p={2} direction='column'>
                <Button
                  sx={{
                    borderRadius: (theme) => theme.spacing(1.5),
                    p: 0.5,
                    py: 1.2,
                    mt: 0,
                    mb: 3,
                    fontSize: '14px !important',
                  }}
                  variant='contained'
                  size='small'
                  fullWidth
                  startIcon={<AddSvg />}
                  onClick={() =>
                    navigate(ROUTES.SETTING_ADD_PACKAGE_SETUP.main.href)
                  }
                >
                  Add Package
                </Button>
                <Button
                  sx={{
                    borderRadius: (theme) => theme.spacing(1.5),
                    p: 0.5,
                    py: 1.2,
                    mt: 0,
                    mb: 3,
                    fontSize: '14px !important',
                  }}
                  variant='outlined'
                  size='small'
                  fullWidth
                  startIcon={<AddColoredSvg />}
                  onClick={() =>
                    navigate(ROUTES.SETTING_ADD_MANUAL_PACKAGE.main.href)
                  }
                >
                  Manual Package
                </Button>
                <Box
                  mt={2}
                  sx={{ display: 'flex', justifyContent: 'space-around' }}
                >
                  <AddFolder />
                  <Body2 fontWeight={600} fontSize={14}>
                    Christmas Special
                  </Body2>
                </Box>
              </Grid>
            </SideBar>
          </Grid>
        )}
        <Grid item xl={9.5} lg={8.5} md={9} sm={12} xs={12} mb={20}>
          <Grid
            container
            m={5}
            mr={25}
            p={2}
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.background.paper,
              width: '90%',
            }}
            direction='column'
          >
            <Grid
              item
              sx={{ display: 'flex', justifyContent: 'space-between' }}
              mt={2}
            >
              <Body2 fontSize={15} fontWeight={500} sx={{ color: '#808080' }}>
                Manual package name
              </Body2>
              <Box mr={5}>
                <DropMenue />
              </Box>
            </Grid>
            <Grid item mt={4} mb={4}>
              <Body2 fontSize={20} fontWeight={600}>
                Manual pc1
              </Body2>
            </Grid>
            <Divider />
            <Grid item my={3}>
              <Box
                sx={{ borderBottom: 1, borderColor: 'divider', width: '400px' }}
              >
                <Tabs
                  value={value}
                  onChange={handleChange}
                  aria-label='basic tabs example'
                  sx={{
                    justifyContent: 'start !important',
                    '&.MuiTabs-scroller': {
                      '&.MuiTabs-flexContainer': {
                        justifyContent: 'start !important',
                      },
                    },
                  }}
                >
                  <Tab label='Details' {...a11yProps(0)} />
                  <Tab label='Payment' {...a11yProps(1)} />
                </Tabs>
              </Box>
            </Grid>
            <Grid item>
              <Box>
                <CustomTabPanel value={value} index={0}>
                  <Hidden mdDown>
                    <>
                      <Grid
                        item
                        ml={2}
                        mt={2}
                        mb={2}
                        sx={{ display: 'flex', alignItems: 'center' }}
                      >
                        <Avatar
                          sx={{
                            width: { lg: 66, xs: 40 },
                            height: { lg: 66, xs: 40 },
                          }}
                        />
                        <Box
                          ml={3}
                          sx={{ display: 'flex', flexDirection: 'column' }}
                        >
                          <Body2 fontWeight={600} fontSize={16}>
                            Martin Peter
                          </Body2>
                          <Body2
                            mt={2}
                            sx={{ color: '#808080' }}
                            fontSize={12}
                            fontWeight={500}
                          >
                            Customer since November 2023
                          </Body2>
                        </Box>
                      </Grid>
                      <Grid item ml={2} mt={2}>
                        <Body2
                          mb={2}
                          sx={{ color: '#808080' }}
                          fontSize={15}
                          fontWeight={500}
                        >
                          Expire Date
                        </Body2>
                        <Body1 fontSize={14} fontWeight={500}>
                          After 3 month
                        </Body1>
                      </Grid>
                      <Grid item mt={2}>
                        <PackageDetailList />
                      </Grid>
                    </>
                  </Hidden>
                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>
                  <PackagePaymentList />
                </CustomTabPanel>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
