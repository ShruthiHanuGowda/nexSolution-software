import { Components, FabProps } from '@mui/material';

import type { StylePropsType } from '@flyksoft/design/index';

export const MuiFab: Components['MuiFab'] = {
  styleOverrides: {
    root: ({ theme }: StylePropsType<FabProps>) => ({
      borderRadius: theme.spacing(0.5),
    }),
  },
};
