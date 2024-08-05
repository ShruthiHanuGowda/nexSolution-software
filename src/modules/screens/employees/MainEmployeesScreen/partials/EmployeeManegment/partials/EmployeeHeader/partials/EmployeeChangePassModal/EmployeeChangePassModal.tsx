import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Typography } from '@mui/material';
import { useEmployeePassword } from 'apis/Employee/EmployeeApis';

import {
  Body1,
  Box,
  Button,
  ButtonBase,
  H4,
  InputText,
} from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';
import { useSetAtom } from 'jotai';
import { globalErrorAtom } from 'store/jotai/globalAtom';

interface IEmployeeChangePassModal {
  onClose: () => void;
}

export const EmployeeChangePassModal: React.FC<IEmployeeChangePassModal> = (
  props
) => {
  const [passwordValue, setPasswordValue] = useState<string | null>(null);
  const [passwordRetypeValue, setPasswordRetypeValue] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const setErrorMessage = useSetAtom(globalErrorAtom);
  const { id } = useParams();

  const updatePass = useEmployeePassword(id!);
  const handleConfirm = () => {
    
    
    if ((passwordValue === passwordRetypeValue) && passwordValue) {
      if (passwordValue?.length < 6) {
        return setErrorMessage('The minimum length of the password must be 6');
      }
      setIsLoading(true);
      updatePass.mutate(passwordValue,{
        onSuccess() {
            
          setIsLoading(false);
          props.onClose();
        },
        onError() {
          setIsLoading(false);
        },
      });
      setError(false);
      
    } else {
      setError(true);
    }
  };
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
              pb: { lg: 1, xs: 0 },
            }}
          >
            Set / Change Password
          </H4>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.secondary,
              fontWeight: 600,
              fontSize: { xs: 13 },
            }}
          >
            Enter the new password
          </Body1>
          <Box
            sx={{
              display: 'grid',
              gap: 3,
              width: { lg: '60%', xs: '90%' },
              mt: 3,
            }}
          >
            <InputText
              size='small'
              label='Password'
              type='password'
              value={passwordValue}
              onChange={(e) => setPasswordValue(e.target.value)}
            />
            <InputText
              size='small'
              label='Re-Type Password'
              type='password'
              
              value={passwordRetypeValue}
              onChange={(e) => setPasswordRetypeValue(e.target.value)}
            />
          </Box>
          {error && (
            <Typography color='red' sx={{ mt: 3, fontSize: '14px' }}>
              The password and the re-typed password do not match
            </Typography>
          )}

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
              loading={isLoading}
              sx={{ px: 4 }}
              variant='contained'
              onClick={handleConfirm}
              disabled={!(passwordValue && passwordRetypeValue)}
            >
              Confirm
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
