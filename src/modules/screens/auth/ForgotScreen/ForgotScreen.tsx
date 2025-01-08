import { Box } from '@flyksoft/design';
import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/system';
import { AdminManagmentResend, ForgotPasswordForm } from './partials';

const ForgotScreen = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        display: 'flex',
        height: '100%',
      }}
    >
      <ForgotPasswordForm />
      {!isSmallScreen && <AdminManagmentResend />}
    </Box>
  );
};

export default ForgotScreen;
