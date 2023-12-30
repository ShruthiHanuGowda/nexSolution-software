import {
  Body1,
  Body2,
  Box,
  Divider,
  FormControlLabel,
  Subtitle2,
  Switch,
} from '@flyksoft/design';

export const PermissionClient = () => {
  return (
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
      <Subtitle2 sx={{ pb: 4 }}>Cilent</Subtitle2>
      <Divider />
      <Box sx={{ pt: 3, display: 'grid', gap: 3, mb: 5 }}>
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
              <Body1 sx={{ mb: 1, fontWeight: 600 }}>
                Can access client’s contact details{' '}
              </Body1>
              <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Disable this permission to hide any client contact details (i.e.
                phone number, email address) from this epmloyee.
              </Body2>
            </>
          }
        />
      </Box>
    </Box>
  );
};
