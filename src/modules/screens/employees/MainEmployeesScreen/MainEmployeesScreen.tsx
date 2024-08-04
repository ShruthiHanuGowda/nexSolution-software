import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useSetAtom } from 'jotai';

import { Box } from '@flyksoft/design';
import { headerTitleAtom } from '@flyksoft/system/store/atoms/global/headerTitle.atom';

import { EmployeeManegment } from './partials';

const MainEmployeesScreen = () => {
  const setHeaderTitle = useSetAtom(headerTitleAtom);
  useEffect(() => {
    setHeaderTitle({
      title: 'Employees',
      titlePath:'',
      subTitle: ' ',
      describe: '',
    });
  }, []);
  return (
    <Box
      sx={{
        pl: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
      }}
    >
      <EmployeeManegment outlet={<Outlet />} />
    </Box>
  );
};

export default MainEmployeesScreen;
