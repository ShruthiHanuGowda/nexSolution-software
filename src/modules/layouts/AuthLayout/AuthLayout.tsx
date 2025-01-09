import { Box } from '@flyksoft/design';
import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/system';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        height: '100vh',
        background: (theme) => theme.palette.background.default,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Box
        component='main'
        sx={{
          boxShadow: (theme) => theme.shadows[9],
          height: '90%',
          width: isSmallScreen ? '90%' : '80%',
          borderRadius: (theme) => theme.spacing(2.5),
          overflow: 'hidden',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default AuthLayout;

