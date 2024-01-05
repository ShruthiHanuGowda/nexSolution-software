import {
  Body1,
  Box,
  Button,
  FormControlLabel,
  H4,
  Switch,
} from '@flyksoft/design/components';

export const RepeatingTimeBlockModal = () => {
  return (
    <>
      <Box
        sx={{
          position: 'absolute' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 870,
          bgcolor: 'background.paper',
          borderRadius: (theme) => theme.spacing(3.8),
          p: 4,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <H4 sx={{ fontSize: 28, fontWeight: 600 }}>Repeating Time Block</H4>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
              pb: 1,
            }}
          >
            Specify the frequency for the repeating time block
          </Body1>
          <FormControlLabel
            sx={{
              '& .MuiTypography-root': {
                fontSize: '14px',
                fontWeight: 600,
              },
            }}
            control={<Switch size='medium' />}
            label='Repeating this time block'
          />
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              pt: 1,
            }}
          >
            <Button variant='outlined' sx={{ px: 4 }}>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 5 }}
              variant='contained'
            >
              Save
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
