import React, { useEffect } from 'react';
import { Hidden, useMediaQuery, useTheme } from '@mui/material';
import { useRecoilState } from 'recoil';

import { Box, Pagination, Tab, Tabs } from '@flyksoft/design';
import { headerTitleAtom } from '@flyksoft/system/store/atoms/global/headerTitle.atom';

import {
  AppoinmentTabMobile,
  AppointmentTab,
  ProductTab,
  ProductTabMobile,
} from './partials';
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
export const CustomerDetailsHistory = () => {
  const [value, setValue] = React.useState(0);
  const [, setHeaderTitle] = useRecoilState(headerTitleAtom);
  useEffect(() => {
    setHeaderTitle({
      title: 'Customer',
      subTitle: '. Customer Details',
      describe: '. History',
    });
  }, []);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  return (
    <Box
      sx={{
        pl: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        pb: 2,
      }}
    >
      <Box
        sx={{
          borderRadius: (theme) => theme.spacing(2.5),
          boxShadow: (theme) => theme.shadows[11],
          backgroundColor: (theme) => theme.palette.grey[100],
          border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
          my: { lg: 1.5, xs: 0 },

          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Box
          sx={{
            py: { lg: 3, xs: 2 },
            height: { lg: '539px', xs: 'auto' },
            overflow: 'auto',
          }}
        >
          <Box sx={{ width: '100%' }}>
            <Box
              sx={{
                borderColor: 'divider',
                px: { lg: 4, xs: 2 },

                '& .MuiTabs-flexContainer': {
                  justifyContent: 'start !important',
                  width: 'max-content',
                },
              }}
            >
              <Tabs
                value={value}
                onChange={handleChange}
                aria-label='basic tabs example'
              >
                <Tab label='Appointment' {...a11yProps(0)} />
                <Tab label='Product' {...a11yProps(1)} />
              </Tabs>
            </Box>
            <Box>
              <CustomTabPanel value={value} index={0}>
                <Hidden smDown>
                  <AppointmentTab />
                </Hidden>
                <Hidden smUp>
                  <AppoinmentTabMobile />
                </Hidden>
              </CustomTabPanel>
              <CustomTabPanel value={value} index={1}>
                <Hidden smDown>
                  <ProductTab />
                </Hidden>
                <Hidden smUp>
                  <ProductTabMobile />
                </Hidden>
              </CustomTabPanel>
            </Box>
          </Box>
        </Box>

        <Box sx={{ px: { lg: 4, xs: 2 }, pb: 2 }}>
          <Pagination
            sx={{
              '& .MuiPaginationItem-previousNext ': {
                backgroundColor: '#FCFCFC !important',
              },
              pt: { lg: 3, xs: 7 },
            }}
            size={!isMatch ? 'large' : 'medium'}
            count={4}
            defaultPage={0}
            shape='rounded'
          />
        </Box>
      </Box>
    </Box>
  );
};
