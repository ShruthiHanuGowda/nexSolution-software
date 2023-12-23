import { Box, H5, Subtitle3 } from '@flyksoft/design';
import { ArrowLeft, ArrowRight } from '@flyksoft/icons/index';

import { DashboardBestEmployeesTable } from './partials/DashboardBestEmployeesTable';

export const DashboardBestEmployees = () => {
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        pt: 2,
        pr: { lg: 8, xs: 2 },
        p: { lg: 4, xs: 2 },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 2,
        }}
      >
        <H5 sx={{ fontWeight: '600' }}>The Best Employees</H5>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ArrowLeft />
          <Subtitle3>5 Nov- 11 Nov 2023</Subtitle3>
          <ArrowRight />
        </Box>
      </Box>
      <DashboardBestEmployeesTable />
    </Box>
  );
};
