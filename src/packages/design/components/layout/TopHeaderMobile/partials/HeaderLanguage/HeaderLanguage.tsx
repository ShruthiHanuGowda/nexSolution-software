import { Avatar, Body2, Box } from '@flyksoft/design';

export const HeaderLanguage = () => {
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          gap: 3,
          alignItems: 'center',
          cursor: 'pointer',
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          px: 1,
          py: 0.5,
          borderRadius: (theme) => theme.spacing(3.3),
          boxShadow: (theme) => theme.shadows[10],
          backgroundColor: (theme) => theme.palette.grey[100],
        }}
      >
        <Avatar sx={{ width: 35, height: 35 }} />

        <Body2 sx={{ fontWeight: '600' }}>EN</Body2>
      </Box>
    </>
  );
};
