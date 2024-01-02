import { Box } from '@flyksoft/design';

import { HeaderAppointment } from './partials';

const MainAppointmentScreen = () => {
  return (
    <Box
      sx={{
        ml: 5,
        mr: 3,
        boxShadow: (theme) => theme.shadows[9],
        backgroundColor: (theme) => theme.palette.grey[100],
        borderRadius: (theme) => theme.spacing(3.5),
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
      }}
    >
      <HeaderAppointment />
    </Box>
  );
};

export default MainAppointmentScreen;
