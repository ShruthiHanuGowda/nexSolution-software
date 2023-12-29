import { Box, Button, Hidden } from '@flyksoft/design';
import { AddSvg } from '@flyksoft/icons/svg';

import { EmployeeSideBarProfileList } from './partials';

export const EmployeeManegmentSideBar = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        py: 3,
        px: { lg: 3, xs: 2 },
      }}
    >
      <Hidden lgDown>
        <Button
          sx={{ borderRadius: (theme) => theme.spacing(1.5), py: 1.7 }}
          variant='contained'
          size='medium'
          fullWidth
          startIcon={<AddSvg />}
        >
          Add Employee
        </Button>
      </Hidden>
      <Box sx={{ display: 'grid', gap: 3, mt: { lg: 4, xs: 0 } }}>
        <EmployeeSideBarProfileList name='Jenny Cooper' />
        <EmployeeSideBarProfileList name='Guy Webb' />
        <EmployeeSideBarProfileList name='Jessica Wilson' />
      </Box>

      <Button
        sx={{
          mt: 5,
          borderRadius: (theme) => theme.spacing(1.5),
          py: 1.7,
          backgroundColor: (theme) => theme.palette.grey.A100,
          color: (theme) => theme.palette.text.secondary + ' !important',
          '&:hover': {
            backgroundColor: (theme) => theme.palette.grey.A100 + ' !important',
            color: (theme) => theme.palette.text.secondary + ' !important',
          },
        }}
        variant='contained'
        size='medium'
      >
        Show Archived Employees
      </Button>
    </Box>
  );
};
