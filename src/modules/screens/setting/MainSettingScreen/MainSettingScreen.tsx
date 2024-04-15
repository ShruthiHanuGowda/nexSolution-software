import { Box } from '@flyksoft/design';
import { SettingManagement } from './partials/SettingManagement/SettingManagement';
import { Outlet } from 'react-router-dom';

const MainSettingScreen = () => {
  return (
    <Box>
      <SettingManagement outlet={<Outlet />} />
    </Box>
  );
};

export default MainSettingScreen;
