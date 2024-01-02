import { Components, radioClasses, RadioProps } from '@mui/material';

import { StylePropsType } from '@flyksoft/design';

export const MuiRadio: Components['MuiRadio'] = {
  styleOverrides: {
    root: ({ theme }: StylePropsType<RadioProps>) => ({
      '&:hover': {
        '& stroke': {
          fill: theme.palette.grey[500],
        },
      },
      [`&.${radioClasses.disabled}`]: {
        '& svg': {
          path: {
            fill: theme.palette.grey[400],
          },
          rect: {
            stroke: theme.palette.grey[400],
          },
        },
      },
    }),
  },
};
