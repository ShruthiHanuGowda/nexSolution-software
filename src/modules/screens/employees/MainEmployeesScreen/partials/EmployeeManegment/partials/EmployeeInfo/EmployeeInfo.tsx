import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router';
import { useGetEmployee } from 'apis/Employee/EmployeeApis';
import { useSetAtom } from 'jotai';
import moment from 'moment';
import { NumberParam, useQueryParam } from 'use-query-params';

import { Box, Grid, Hidden, Tab, Tabs } from '@flyksoft/design';
import { headerTitleAtom } from '@flyksoft/system/store/atoms/global/headerTitle.atom';

import { EmployeeHeader } from '..';

import { EmployeePermissions } from './partials/EmployeePermissions';
import {
  EmployeeCompensation,
  EmployeeInfoDetails,
  EmployeeInfoMenu,
  EmployeeLocation,
  EmployeeMobileDetails,
  EmployeeNotification,
  EmployeeServices,
  EmployeeWorkHours,
} from './partials';
import { Skeleton } from '@mui/material';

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

export const EmployeeInfo = () => {
  const setHeaderTitle = useSetAtom(headerTitleAtom);
  const { id } = useParams();
  const { t } = useTranslation();
  useEffect(() => {
    setHeaderTitle({
      title: 'Employees',
      titlePath: ' ',
      subTitle: ' ',
      describe: '',
    });
  }, []);
  const { employeeDetails, isLoading, isError } = useGetEmployee(id!);
  const [value, setValue] = React.useState(0);
  const [infoBox] = useQueryParam('info-box', NumberParam);
  const infoBoxes = [
    <EmployeeInfoDetails employeeDetails={employeeDetails!} employeeId={id!} />,
    <EmployeeLocation />,
    <EmployeeNotification />,
    <EmployeePermissions />,
    <EmployeeServices />,
    <EmployeeWorkHours />,
    <EmployeeCompensation />,
  ];
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <>
      {!isLoading && !isError  ? (
        <Box
          sx={{
            borderLeft: (theme) => `2px solid ${theme.palette.grey[300]}`,
          }}
        >
          <Grid container>
            <Grid item xs={12}>
              <EmployeeHeader
                name={
                  employeeDetails?.firstName + ' ' + employeeDetails?.lastName
                }
                time={`${t('Employee since')} ${moment(employeeDetails?.employeeSince).format(' Do MMMM YYYY')}`}
                employeeId={employeeDetails?.id!}
                image={employeeDetails?.image || ''}
              />
            </Grid>
            <Grid item xs={12}>
              <Hidden lgDown>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    pb: 3,
                    pl: 9,
                    pr: 5.5,
                  }}
                >
                  <Box sx={{ display: 'flex', pt: 4.5, gap: 4 }}>
                    <EmployeeInfoMenu />
                    <Box sx={{ flex: 1 }}>{infoBoxes[infoBox ?? 0]}</Box>
                  </Box>
                </Box>
              </Hidden>
              <Hidden lgUp>
                <Tabs
                  sx={{
                    px: 2.2,
                    '& button': {
                      fontSize: 14,
                      mr: 2,
                      color: (theme) => theme.palette.text.secondary,
                    },
                    '& .Mui-selected': {
                      color: (theme) => theme.palette.primary.main,
                    },
                    '& .Mui-disabled': {
                      display: 'none',
                    },
                    '& .MuiTabs-flexContainer': {
                      width: 'max-content',
                    },
                  }}
                  value={value}
                  onChange={handleChange}
                  variant='scrollable'
                  aria-label='basic tabs example'
                >
                  <Tab label='Details' {...a11yProps(0)} />
                  <Tab label='Location' {...a11yProps(1)} />
                  <Tab label='Notifications' {...a11yProps(2)} />
                  <Tab label='Permissions' {...a11yProps(3)} />
                  <Tab label='Services' {...a11yProps(4)} />
                  <Tab label='Work Hours' {...a11yProps(5)} />
                  <Tab label='Compensation' {...a11yProps(6)} />
                </Tabs>
                <CustomTabPanel value={value} index={0}>
                  <EmployeeMobileDetails employeeDetails={employeeDetails!} />
                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>
                  <EmployeeLocation />
                </CustomTabPanel>
                <CustomTabPanel value={value} index={2}>
                  <EmployeeNotification />
                </CustomTabPanel>
                <CustomTabPanel value={value} index={3}>
                  <EmployeePermissions />
                </CustomTabPanel>
                <CustomTabPanel value={value} index={4}>
                  <EmployeeServices />
                </CustomTabPanel>
                <CustomTabPanel value={value} index={5}>
                  <EmployeeWorkHours />
                </CustomTabPanel>
                <CustomTabPanel value={value} index={6}>
                  <EmployeeCompensation />
                </CustomTabPanel>
              </Hidden>
            </Grid>
          </Grid>
        </Box>
      ) : (
        <Grid container sx={{ 
          pt:4,
          pb: 3,
          pl: 9,
          pr: 5.5,
          }}>
            <Grid item xs={12}>
              <Box sx={{
                display:'flex',
                alignItems:'center',
                width:'600px'
                }}>
                <Skeleton variant="circular" width={128} height={128} />
                <Box sx={{ml:2 , width:{lg:300 ,xs:200}}}>
                <Skeleton variant="rounded"  width={'100%'} height={20} />
                <Skeleton variant="text" sx={{ fontSize: '1rem' }} width={'100%'} />
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} sx={{display:'flex'}}>
             
         
                <Box
                  sx={{

                    px: 2.2,
                    display:'flex',
                    flexDirection:'column',
                    mt:3,
                    width:{lg:200 ,xs:150}
                  }}
                 
                >
                   <Skeleton variant="text" sx={{ fontSize: '2rem',mt:2 }} width={'100%'} />
                   <Skeleton variant="text" sx={{ fontSize: '2rem',mt:2 }} width={'100%'} />
                   <Skeleton variant="text" sx={{ fontSize: '2rem',mt:2 }} width={'100%'} />
                   <Skeleton variant="text" sx={{ fontSize: '2rem',mt:2 }} width={'100%'} />
                   <Skeleton variant="text" sx={{ fontSize: '2rem',mt:2 }} width={'100%'} />
                   <Skeleton variant="text" sx={{ fontSize: '2rem',mt:2 }} width={'100%'} />
                   <Skeleton variant="text" sx={{ fontSize: '2rem',mt:2 }} width={'100%'} />
                </Box>
                <Skeleton variant="rounded" width={'50%'} height={400} sx={{mt:5, ml:5}} />
            
            </Grid>
          </Grid>
      )}
    </>
  );
};
