import { Box, Button, H2, InputText } from '@flyksoft/design';

export const ForgotPasswordForm = () => {
  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        px: 6,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 7,
      }}
    >
      <H2
        sx={{
          color: (theme) => theme.palette.secondary.main,
          fontWeight: '700',
        }}
      >
        Forgot Password?
      </H2>
      <InputText label='Your Email' type='email' />

      <Button sx={{ mt: 6 }} fullWidth size='large' variant='contained'>
        Reset Password
      </Button>
    </Box>
  );
};
