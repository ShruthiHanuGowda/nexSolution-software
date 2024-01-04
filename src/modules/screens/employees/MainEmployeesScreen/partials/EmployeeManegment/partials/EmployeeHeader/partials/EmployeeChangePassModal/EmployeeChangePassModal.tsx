import { Body1, Box, Button, H4, InputText } from '@flyksoft/design/components';

export const EmployeeChangePassModal = () => {
  return (
    <>
      <Box
        sx={{
          position: 'absolute' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 580,
          bgcolor: 'background.paper',
          borderRadius: (theme) => theme.spacing(3.8),
          p: 4,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <H4 sx={{ fontSize: 28, fontWeight: 600, pb: 3 }}>Change Password</H4>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
            }}
          >
            Enter the new password for Guy.
          </Body1>
          <Box sx={{ display: 'grid', gap: 3, width: '60%', mt: 5 }}>
            <InputText size='small' label='Email' type='email' />
            <InputText size='small' label='Password' type='password' />
            <InputText size='small' label='Re-Type Password' type='password' />
          </Box>

          <Box
            sx={{
              display: 'flex',
              gap: 2,
              mt: 7,
            }}
          >
            <Button variant='outlined' sx={{ px: 4 }}>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 4 }}
              variant='contained'
            >
              Confirm
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
