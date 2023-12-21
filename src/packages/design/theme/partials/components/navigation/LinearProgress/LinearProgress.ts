import {
  Components,
  linearProgressClasses,
  LinearProgressProps,
} from '@mui/material';

import { StylePropsType } from '@flyksoft/design/theme/types';

export const MuiLinearProgress: Components['MuiLinearProgress'] = {
  styleOverrides: {
    root: ({ theme }: StylePropsType<LinearProgressProps>) => ({
      borderRadius: theme.spacing(0.25),
      [`&.${linearProgressClasses.colorPrimary}`]: {
        backgroundColor: theme.palette.line.primary,
      },
    }),
  },
};
