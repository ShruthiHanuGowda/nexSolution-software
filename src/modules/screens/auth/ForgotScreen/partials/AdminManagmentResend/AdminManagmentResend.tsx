import { Box, H2, Subtitle1 } from '@flyksoft/design';

export const AdminManagmentResend = () => {
  return (
    <Box
      sx={{
        flex: 1,
        backgroundImage:
          ' linear-gradient(149.27deg, #5546A0 1.84%, #915098 47.41%, #EB5F8C 97.72%)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2.5,
          alignItems: 'center',
          maxWidth: '85%',
          color: (theme) => theme.palette.common.white,
        }}
      >
        <H2>Admin Management</H2>
        <Subtitle1>
          Don’t worry.We’ll reset your password and send you a link to create a
          new one.
        </Subtitle1>
      </Box>
    </Box>
  );
};
