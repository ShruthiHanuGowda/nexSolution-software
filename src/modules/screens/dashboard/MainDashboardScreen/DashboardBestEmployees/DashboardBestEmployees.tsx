import { Body2, Box, H5, Hidden, Overline, Subtitle3 } from '@flyksoft/design';
import { ArrowLeft, ArrowRight } from '@flyksoft/icons/index';

import { DashboardBestEmployeesTable } from './partials/DashboardBestEmployeesTable';
import { DshboardBestEmployeesTabelMobile } from './partials';

export const DashboardBestEmployees = () => {
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        p: { xs: 2, lg: 4 },
        pr: { xs: 1, lg: 8 },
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
        <Hidden lgDown>
          <H5 sx={{ fontWeight: '600' }}>The Best Employees</H5>
        </Hidden>
        <Hidden lgUp>
          <Body2 sx={{ fontWeight: '600' }}>The Best Employees</Body2>
        </Hidden>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ArrowLeft />
          <Hidden lgDown>
            <Subtitle3>5 Nov- 11 Nov 2023</Subtitle3>
          </Hidden>
          <Hidden lgUp>
            <Overline>5 Nov- 11 Nov 2023</Overline>
          </Hidden>

          <ArrowRight />
        </Box>
      </Box>
      <Hidden lgDown>
        <DashboardBestEmployeesTable />
      </Hidden>
      <Hidden lgUp>
        <Box
          sx={{
            display: 'grid',
            gap: 2,
          }}
        >
          <DshboardBestEmployeesTabelMobile />
          <DshboardBestEmployeesTabelMobile />
          <DshboardBestEmployeesTabelMobile />
        </Box>
      </Hidden>
    </Box>
  );
};
