import { Box, ButtonBase, H2, Subtitle1 } from '@flyksoft/design';
import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';

export const AdminManagmentRequest = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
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
          gap: { xs: 1, md: 3 },
          alignItems: 'center',
          maxWidth: '80%',
          color: (theme) => theme.palette.common.white,
        }}
      >
        {!isSmallScreen && <H2>Admin Management</H2>}
        <Subtitle1>
          If you want to become a member, apply to our portal.
        </Subtitle1>
      </Box>
      <ButtonBase
        sx={{
          mt: 6,
          fontSize: (theme) => theme.typography.subtitle2,
          color: (theme) => theme.palette.common.white,
          py: 2,
          px: 4,
          border: (theme) => `2px solid ${theme.palette.common.white}`,
          borderRadius: (theme) => theme.spacing(1.5),
        }}
      >
        Send Request
      </ButtonBase>
    </Box>
  );
};
