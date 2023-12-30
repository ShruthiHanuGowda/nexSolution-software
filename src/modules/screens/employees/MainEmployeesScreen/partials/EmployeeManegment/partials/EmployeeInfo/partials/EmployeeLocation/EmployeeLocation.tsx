import { Box, FormControlLabel, Switch } from '@flyksoft/design';

export const EmployeeLocation = () => {
  return (
    <>
      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          borderRadius: (theme) => theme.spacing(3),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          boxShadow: (theme) => theme.shadows[17],
          mb: 4,
          mt: 1,
          py: 4,
          px: 7,
        }}
      >
        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={
            <Switch defaultChecked={true} sx={{ mr: 3 }} size='medium' />
          }
          label='Beautiful Minds Salon(Main)'
        />
      </Box>
      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          borderRadius: (theme) => theme.spacing(3),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          boxShadow: (theme) => theme.shadows[17],
          my: 2,
          py: 4,
          px: 7,
        }}
      >
        <FormControlLabel
          sx={{
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={<Switch sx={{ mr: 3 }} size='medium' />}
          label='Beautiful Minds Salon Business Bay'
        />
      </Box>
    </>
  );
};
