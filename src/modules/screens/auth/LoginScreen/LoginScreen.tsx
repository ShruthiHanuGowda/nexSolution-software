import { Box } from '@flyksoft/design';

import { AdminManagmentRequest, LoginForm } from './partials';

const LoginScreen = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: {
          xs: 'column', // Mobile view: stack components vertically
          sm: 'row',    // Small screens and above: side by side
        },
        height: '100vh', // Full height of the viewport
      }}
    >
      <AdminManagmentRequest />
      <LoginForm />
    </Box>
  );
};

export default LoginScreen;
