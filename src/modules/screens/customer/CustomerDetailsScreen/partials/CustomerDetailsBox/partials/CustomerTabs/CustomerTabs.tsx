import React from 'react';

import { Box, Hidden, Tab, Tabs } from '@flyksoft/design';

import { PackageTabMobile } from './partials/PackagesTab/partials';
import {
  CreditGiftCardsTab,
  MembershipMobile,
  MembershipTab,
  PackagesTab,
  TimeLineTab,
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

export const CustomerTabs = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  return (
    <Box sx={{ py: { lg: 3, xs: 2 }, borderLeft: '1px solid #E0E0E0', pl: 2 }}>
      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label='basic tabs example'
          >
            <Tab label='Timeline' {...a11yProps(0)} />
            <Tab label='Credit/Gift Cards' {...a11yProps(1)} />
            <Tab label='Packages' {...a11yProps(2)} />
            <Tab label='Membership' {...a11yProps(3)} />
          </Tabs>
        </Box>
        <Box>
          <CustomTabPanel value={value} index={0}>
            <TimeLineTab />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <CreditGiftCardsTab />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            <Hidden mdDown>
              <PackagesTab />
            </Hidden>
            <Hidden mdUp>
              <PackageTabMobile />
            </Hidden>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={3}>
            <Hidden mdDown>
              <MembershipTab />
            </Hidden>
            <Hidden mdUp>
              <MembershipMobile />
            </Hidden>
          </CustomTabPanel>
        </Box>
      </Box>
    </Box>
  );
};
