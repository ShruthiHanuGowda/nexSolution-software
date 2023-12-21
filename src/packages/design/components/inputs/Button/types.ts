import type { ReactNode } from 'react';
import type { LoadingButtonProps } from '@mui/lab/LoadingButton';
import { ButtonProps as MuiButtonProps } from '@mui/material';

export type ButtonProps = LoadingButtonProps &
  MuiButtonProps & {
    title?: ReactNode;
  };
