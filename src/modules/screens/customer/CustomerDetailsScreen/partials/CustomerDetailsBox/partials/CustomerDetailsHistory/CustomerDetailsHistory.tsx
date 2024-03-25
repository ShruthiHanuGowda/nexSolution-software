import React, { useEffect, useState } from 'react';
import { Hidden, IconButton, useMediaQuery, useTheme } from '@mui/material';
import { atom, useAtom, useSetAtom } from 'jotai';
import { useRecoilState } from 'recoil';

import { Box, InputText, Tab, Tabs } from '@flyksoft/design';
import { FilterSvg, SearchSvg } from '@flyksoft/icons/svg';
import {
  initialCustomerAppointmentHistoryFilter,
  initialCustomerProductHistoryFilter,
} from '@flyksoft/modules/screens/customer/types';
import { headerTitleAtom } from '@flyksoft/system/store/atoms/global/headerTitle.atom';

import HistoryFilterDrawer, {
  customerAppointmentHistoryFilter,
  customerProductHistoryFilter,
} from './partials/HistoryFilterDrawer';
import { BalanceTab } from './BalanceTab';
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
export const selectedHistoryTabAtom = atom<string>('appointment');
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
  const [filteredAppointmentHistory, setFilteredAppointmentHistory] = useAtom(
    customerAppointmentHistoryFilter
  );
  const [filteredProductHistory, setFilteredProductHistory] = useAtom(
    customerProductHistoryFilter
  );
  const setSelectedHistoryTab = useSetAtom(selectedHistoryTabAtom);

  useEffect(() => {
    setHeaderTitle({
      title: 'Customer',
      subTitle: '. Customer Details',
      describe: '. History',
    });
  }, []);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    setSelectedHistoryTab(newValue === 0 ? 'appointment' : 'product');
    setFilteredProductHistory(initialCustomerProductHistoryFilter);
    setFilteredAppointmentHistory(initialCustomerAppointmentHistoryFilter);
  };
  const theme = useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const [openTableFilterDrawer, setOpenTableFilterDrawer] =
    useState<boolean>(false);
  const isAppointment = value === 0;

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          gap: 1,
          paddingLeft: '40px',
          mb: 3,
          alignItems: 'end',
        }}
      >
        <InputText
          value={
            isAppointment
              ? filteredAppointmentHistory.query
              : filteredProductHistory.query
          }
          onChange={(e) => {
            if (isAppointment) {
              setFilteredAppointmentHistory({
                ...filteredAppointmentHistory,
                query: e.target.value,
              });
            } else {
              setFilteredProductHistory({
                ...filteredProductHistory,
                query: e.target.value,
              });
            }
          }}
          size='tiny'
          sx={{
            width: '368px',
            '& .MuiInputBase-root': {
              borderRadius: (theme) => theme.spacing(1.9),
              backgroundColor: (theme) => theme.palette.background.paper,
              boxShadow: (theme) => theme.shadows[11],
              '& input ': {
                padding: '8px 16px',
              },
            },
          }}
          placeholder='Search by employee or service'
          InputProps={{
            endAdornment: <SearchSvg />,
          }}
        />
        <IconButton
          onClick={() => setOpenTableFilterDrawer(true)}
          sx={{
            backgroundColor: (theme) => theme.palette.primary.main,
            boxShadow: (theme) => theme.shadows[13],
            '&:hover': {
              backgroundColor: (theme) => theme.palette.primary.main,
            },
            p: 1,
            borderRadius: '15px',
          }}
        >
          <FilterSvg />
        </IconButton>
        <HistoryFilterDrawer
          open={openTableFilterDrawer}
          onClose={() => setOpenTableFilterDrawer(false)}
        />
      </Box>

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
                  <Tab label='Balance' {...a11yProps(2)} />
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
                <CustomTabPanel value={value} index={2}>
                  <Hidden smDown>
                    <BalanceTab />
                  </Hidden>
                  {/* <Hidden smUp>
                    <ProductTabMobile />
                  </Hidden> */}
                </CustomTabPanel>
              </Box>
            </Box>
          </Box>

          {/* <Box sx={{ px: { lg: 4, xs: 2 }, pb: 2 }}>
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
          </Box> */}
        </Box>
      </Box>
    </>
  );
};
