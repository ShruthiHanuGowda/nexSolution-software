import { Box } from '@flyksoft/design';

import { AdminManagmentRequest, LoginForm } from './partials';

const LoginScreen = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        height: '100%',
      }}
    >
      <LoginForm />
      <AdminManagmentRequest />
    </Box>
  );
};

export default LoginScreen;
