import { Box } from '@flyksoft/design';

import { EmployeeManegment } from './partials';

const MainEmployeesScreen = () => {
  return (
    <Box
      sx={{
        pl: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
      }}
    >
      <EmployeeManegment />
    </Box>
  );
};

export default MainEmployeesScreen;
