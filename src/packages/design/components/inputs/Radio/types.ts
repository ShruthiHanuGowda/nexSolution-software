import type { ReactElement } from 'react';
import type { RadioProps } from '@mui/material';

export interface RadioComponentProps extends Omit<RadioProps, 'color'> {
  label?: string | ReactElement;
  disabled?: RadioProps['disabled'];
  checked?: RadioProps['checked'];
  size?: RadioProps['size'];
  color?: 'primary';
}
