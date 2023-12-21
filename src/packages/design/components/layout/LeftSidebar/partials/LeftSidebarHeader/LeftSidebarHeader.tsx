import { Box, H3 } from '@flyksoft/design';

export const LeftSidebarHeader = () => {
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          justifyContent: 'center',
          pb: 8,
          pt: 4,
        }}
      >
        <H3 sx={{ color: (theme) => theme.palette.common.white }}>LOGO</H3>
      </Box>
    </>
  );
};
