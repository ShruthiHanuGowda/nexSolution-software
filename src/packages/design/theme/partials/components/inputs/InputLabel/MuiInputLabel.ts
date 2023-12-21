import type { CSSProperties } from 'react';
import { Components, inputLabelClasses, InputLabelProps } from '@mui/material';

import type { StylePropsType } from '@flyksoft/design/theme';
export const MuiInputLabel: Components['MuiInputLabel'] = {
  styleOverrides: {
    root: ({ theme }: StylePropsType<InputLabelProps>) => ({
      margin: '0',
      maxWidth: '100% !important',
      ...theme.typography.subtitle2,
      color: theme.palette.text.primary,
      [`&.${inputLabelClasses.disabled}`]: {
        color: theme.palette.text.disabled,
      },
      [`&.${inputLabelClasses.focused}`]: {
        color: theme.palette.text.primary,
      },
      [`&.${inputLabelClasses.error}`]: {
        color: theme.palette.text.secondary,
      },
      position: 'relative !important' as CSSProperties['position'],
      transform: 'none !important',
      marginBottom: theme.spacing(0.75),
      pointerEvents: 'initial',
    }),
  },
};
