import React from 'react';
import { useTranslation } from 'react-i18next';

import { Box, Hidden, Tab, Tabs } from '@flyksoft/design';

import {
  CreditGiftCardsTab,
  FormTab,
  MembershipMobile,
  MembershipTab,
  PackagesTab,
  TimeLineTab,
} from './partials';
import { PackageTabMobile } from './partials/PackagesTab/partials';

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
  const { t } = useTranslation();
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  return (
    <Box>
      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', position: 'sticky', top: 0, zIndex: 100, background: '#f7f7f9', pt: 2 }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label='basic tabs example'
          >
            <Tab
              sx={{ fontWeight: '500' }}
              label={t('Timeline')}
              {...a11yProps(0)}
            />
            <Tab
              sx={{ fontWeight: '500' }}
              label={t('Credit/Gift Cards')}
              {...a11yProps(1)}
            />
            <Tab
              sx={{ fontWeight: '500' }}
              label={t('Packages')}
              {...a11yProps(2)}
            />
            <Tab
              sx={{ fontWeight: '500' }}
              label={t('Membership')}
              {...a11yProps(3)}
            />
            <Tab
              sx={{ fontWeight: '500' }}
              label={t('form')}
              {...a11yProps(4)}
            />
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
          <CustomTabPanel value={value} index={4}>
            <FormTab />
          </CustomTabPanel>
        </Box>
      </Box>
    </Box>
  );
};
