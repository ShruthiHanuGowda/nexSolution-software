import { Body1, Box, ButtonBase } from '@flyksoft/design';
import { ArrowLeft, ArrowRight } from '@flyksoft/icons/svg';

import { WorkHoursDateList } from './partials';

export const EmployeeWorkHours = () => {
  return (
    <>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <ButtonBase>
          <ArrowLeft />
        </ButtonBase>
        <Body1 sx={{ fontWeight: '600' }}>November 19- 25, 2023</Body1>
        <ButtonBase>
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
          p: 3,
        }}
      >
        <WorkHoursDateList date='Sun' time='11/19' clock='8:00 AM - 11:00 PM' />
        <WorkHoursDateList date='Mon' time='11/20' clock='8:00 AM - 11:00 PM' />
        <WorkHoursDateList date='Tue' time='11/21' clock='8:00 AM - 11:00 PM' />
        <WorkHoursDateList date='Wed' time='11/22' clock='8:00 AM - 11:00 PM' />
        <WorkHoursDateList date='Thu' time='11/23' clock='8:00 AM - 11:00 PM' />
        <WorkHoursDateList date='Fri' time='11/24' clock='8:00 AM - 11:00 PM' />
        <WorkHoursDateList date='Sat' time='11/25' clock='8:00 AM - 11:00 PM' />
      </Box>
    </>
  );
};
