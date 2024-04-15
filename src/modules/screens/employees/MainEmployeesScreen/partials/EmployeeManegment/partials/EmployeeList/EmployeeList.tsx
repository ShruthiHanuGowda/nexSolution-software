import { useNavigate } from 'react-router-dom';
import { useGetEmployees } from 'apis/Employee/EmployeeApis';

import { Box, Button, Hidden } from '@flyksoft/design';
import { AddSvg } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';

import { EmployeeListItem } from './partials';

export const EmployeeList = () => {
  // const result = useGetEmployeesQuery({
  //   showArchived: false,
  //   query: '',
  //   page: 1,
  //   itemCount: 10,
  // });
  const { data: employees } = useGetEmployees();
  const navigate = useNavigate();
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
          onClick={() => navigate(ROUTES.EMPLOYEES_ADD.main.href)}
        >
          Add Employee
        </Button>
      </Hidden>
      <Box sx={{ display: 'grid', gap: 3, mt: { lg: 4, xs: 0 } }}>
        {employees?.results?.map((emp) => (
          <EmployeeListItem
            image={emp?.image || ''}
            name={emp.name}
            employeeId={emp.id}
          />
        ))}
      </Box>

      <Button
        sx={{
          mt: 5,
          borderRadius: (theme) => theme.spacing(1.5),
          py: 1.7,
          backgroundColor: (theme) => theme.palette.grey.A100,
          color: (theme) => theme.palette.text.secondary + ' !important',
          boxShadow: (theme) => theme.shadows[16],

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
