import { Box, FormControlLabel, Subtitle2, Switch } from '@flyksoft/design';

export const EmployeeNotification = () => {
  return (
    <>
      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          borderRadius: (theme) => theme.spacing(3),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          boxShadow: (theme) => theme.shadows[17],
          my: 2,
          p: 4,
        }}
      >
        <Subtitle2>Send SMS when:</Subtitle2>
        <Box sx={{ pt: 3, display: 'grid', gap: 1, mb: 5 }}>
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={<Switch sx={{ mr: 3 }} size='medium' />}
            label='Online booking are created, changed, or removed'
          />
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={<Switch sx={{ mr: 3 }} size='medium' />}
            label='Other booking are created, changed, or removed'
          />
        </Box>

        <Subtitle2>Send Email when:</Subtitle2>
        <Box sx={{ pt: 3, display: 'grid', gap: 1, mb: 5 }}>
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={<Switch sx={{ mr: 3 }} size='medium' />}
            label='Online booking are created'
          />
        </Box>

        <Subtitle2>Send mobile app notification when:</Subtitle2>
        <Box sx={{ pt: 3, display: 'grid', gap: 1, mb: 5 }}>
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '16px',
                fontWeight: 500,
              },
            }}
            control={<Switch sx={{ mr: 3 }} size='medium' />}
            label='New message is received'
          />
        </Box>
      </Box>
    </>
  );
};
