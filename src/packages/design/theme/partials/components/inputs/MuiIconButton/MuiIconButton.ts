import { type Components, type IconButtonProps } from '@mui/material';

import { StylePropsType } from '@flyksoft/design';

export const MuiIconButton: Components['MuiIconButton'] = {
  defaultProps: {
    size: 'medium',
    color: 'primary',
  },
  styleOverrides: {
    // root: ({ theme }: StylePropsType<IconButtonProps>) => ({
    // }),
  },
  variants: [
    {
      props: {
        size: 'medium',
      },
      style: ({ theme }: StylePropsType<IconButtonProps>) => ({
        padding: theme.spacing(1),
        borderRadius: theme.spacing(1.3),
        border: `1px solid ${theme.palette.grey[300]}`,
        boxShadow: theme.shadows[11],

        '&:hover': {
          backgroundColor: theme.palette.grey[100],
          borderColor: theme.palette.grey[400],
        },
      }),
    },
  ],
};
