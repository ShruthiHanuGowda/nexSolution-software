import { Box, Button } from '@flyksoft/design';
import { AddSvg } from '@flyksoft/icons/svg';

import { EmployeeSideBarProfileList } from './partials';

export const EmployeeManegmentSideBar = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        p: 3,
      }}
    >
      <Button
        sx={{ borderRadius: (theme) => theme.spacing(1.5), py: 1.7 }}
        variant='contained'
        size='medium'
        startIcon={<AddSvg />}
      >
        Add Employee
      </Button>
      <Box sx={{ display: 'grid', gap: 3, mt: 4 }}>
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
