import { Box } from '@flyksoft/design';
import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/system';
import { AdminManagmentRequest, LoginForm } from './partials';

const LoginScreen = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: {
          xs: 'column', // Mobile view: stack components vertically
          sm: 'row',    // Small screens and above: side by side
        },
        height: isSmallScreen ? '85vh' : '100vh',
      }}
    >
      {!isSmallScreen && <AdminManagmentRequest />}
      <LoginForm />
    </Box>
  );
};

export default LoginScreen;
