import { useState } from 'react';
import { useParams } from 'react-router';
import { useGetWorkingHours } from 'apis/Employee/EmployeeApis';
import moment from 'moment';

import { Body1, Box, ButtonBase } from '@flyksoft/design';
import { ArrowLeft, ArrowRight } from '@flyksoft/icons/svg';

import { WorkHoursDateList } from './partials';
import { Skeleton } from '@mui/material';
export const EmployeeWorkHours = () => {
  const { id } = useParams();
  const [filterDays, setFilterDays] = useState(new Date());
  const { employeeHours, isLoading, isError } = useGetWorkingHours(
    id!,
    moment(filterDays).format('YYYY-MM-DD'),
    moment(filterDays).add(6, 'days').format('YYYY-MM-DD')
  );
  const getAfterSevenDays = () => {
    const newFilterDays = moment(filterDays).add(6, 'days').toDate();
    setFilterDays(newFilterDays);
  };
  const getBeforeSevenDays = () => {
    const newFilterDays = moment(filterDays).subtract(6, 'days').toDate();
    setFilterDays(newFilterDays);
  };
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          mt: { lg: 0, xs: 2 },
        }}
      >
        <ButtonBase onClick={() => getBeforeSevenDays()}>
          <ArrowLeft />
        </ButtonBase>
        <Body1 sx={{ fontWeight: '600', fontSize: { lg: 20, xs: 14 } }}>
          {moment(filterDays).format('MMMM DD YYYY')} -
          {moment(filterDays).add(6, 'days').format('MMMM DD YYYY')}
        </Body1>
        <ButtonBase onClick={() => getAfterSevenDays()}>
          <ArrowRight />
        </ButtonBase>
      </Box>

      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          borderRadius: (theme) => theme.spacing(3),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          boxShadow: (theme) => theme.shadows[17],
          my: 2,
          p: { lg: 3, xs: 1 },
          mx: { lg: 0, xs: 2 },
        }}
      >
        {isLoading &&
          <>
            <Skeleton variant='rounded' width={"100%"} height={"70px"} />
            <Skeleton variant='rounded' width={"100%"} height={"70px"} sx={{ mt: 2 }} />
            <Skeleton variant='rounded' width={"100%"} height={"70px"} sx={{ mt: 2 }} />
            <Skeleton variant='rounded' width={"100%"} height={"70px"} sx={{ mt: 2 }} />
            <Skeleton variant='rounded' width={"100%"} height={"70px"} sx={{ mt: 2 }} />
            <Skeleton variant='rounded' width={"100%"} height={"70px"} sx={{ mt: 2 }} />
            <Skeleton variant='rounded' width={"100%"} height={"70px"} sx={{ mt: 2 }} />
          </>
        }
        {(employeeHours?.results ?? []).map((workingHrs) => (
          <WorkHoursDateList
            key={workingHrs.date}
            date={workingHrs.date}
            times={workingHrs.times}
            workingHrs={workingHrs}
          />
        ))}
      </Box>
    </>
  );
};
