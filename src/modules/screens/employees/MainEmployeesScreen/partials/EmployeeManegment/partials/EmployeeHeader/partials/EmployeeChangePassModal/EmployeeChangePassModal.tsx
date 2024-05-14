import React from 'react';

import { Body1, Box, Button, H4, InputText } from '@flyksoft/design/components';
import { ButtonBase } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

interface IEmployeeChangePassModal {
  onClose: () => void;
}

export const EmployeeChangePassModal: React.FC<IEmployeeChangePassModal> = (
  props
) => {
  return (
    <>
      <Box
        sx={{
          position: 'absolute' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: { lg: 580, xs: 300 },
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
            position: 'relative',
          }}
        >
          <ButtonBase
            sx={{ position: 'absolute', top: '-1rem', right: '-1rem' }}
            onClick={() => props.onClose()}
          >
            <CloseSvg />
          </ButtonBase>
          <H4
            sx={{
              fontSize: { lg: 28, xs: 15 },
              fontWeight: 600,
              pb: { lg: 3, xs: 0 },
            }}
          >
            Change Password
          </H4>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
              fontSize: { xs: 13 },
            }}
          >
            Enter the new password for Guy.
          </Body1>
          <Box
            sx={{
              display: 'grid',
              gap: 3,
              width: { lg: '60%', xs: '90%' },
              mt: 5,
            }}
          >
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
            <Button
              variant='outlined'
              sx={{ px: 4 }}
              onClick={() => props.onClose()}
            >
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
