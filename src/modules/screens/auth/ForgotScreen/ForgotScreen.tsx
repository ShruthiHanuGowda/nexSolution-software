import { Box } from '@flyksoft/design';

import { ForgotPasswordForm } from './partials';
import { AdminManagmentResend } from './partials';

const ForgotScreen = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        height: '100%',
      }}
    >
      <ForgotPasswordForm />
      <AdminManagmentResend />
    </Box>
  );
};

export default ForgotScreen;
