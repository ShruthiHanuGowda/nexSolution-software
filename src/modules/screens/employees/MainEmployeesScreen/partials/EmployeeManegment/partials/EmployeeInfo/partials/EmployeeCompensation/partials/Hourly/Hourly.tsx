import { Body1, Body2, Box, FormControlLabel, Switch } from '@flyksoft/design';

export const Hourly = () => {
  return (
    <Box
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderRadius: (theme) => theme.spacing(3),
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        boxShadow: (theme) => theme.shadows[17],
        mb: 3,
        p: 2,
        pl: 4,
      }}
    >
      <FormControlLabel
        sx={{
          alignItems: 'start',
          '& .MuiTypography-root': {
            fontSize: '16px',
            fontWeight: 500,
          },
        }}
        control={<Switch sx={{ mr: 3 }} size='medium' />}
        label={
          <>
            <Body1 sx={{ mb: 1, fontWeight: 600 }}>Hourly</Body1>
            <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
              Compensation is calculated using a flat rate per hour
            </Body2>
          </>
        }
      />
    </Box>
  );
};
