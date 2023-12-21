import { Components, PaperProps } from '@mui/material';

import { StylePropsType } from '@flyksoft/design';

export const MuiPaper: Components['MuiPaper'] = {
  defaultProps: {
    elevation: 0,
    square: true,
  },
  styleOverrides: {
    root: ({ theme }: StylePropsType<PaperProps>) => ({
      boxShadow: theme.shadow,
      borderRadius: +theme.shape.borderRadius * 1,
    }),
  },
};
