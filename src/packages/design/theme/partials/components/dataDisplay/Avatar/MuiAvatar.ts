import { AvatarProps, Components } from '@mui/material';

import { StylePropsType } from '@flyksoft/design';

export const MuiAvatar: Components['MuiAvatar'] = {
  styleOverrides: {
    root: ({ theme }: StylePropsType<AvatarProps>) => ({
      color: theme.palette.background.default,
      backgroundColor: theme.palette.text.primary,
    }),
  },
};
