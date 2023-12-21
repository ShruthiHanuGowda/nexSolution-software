import { Components, radioClasses, RadioProps } from '@mui/material';

import { StylePropsType } from '@flyksoft/design';
import { RadioStateOffSvg, RadioStateOnSvg } from '@flyksoft/icons';

export const MuiRadio: Components['MuiRadio'] = {
  defaultProps: {
    icon: <RadioStateOffSvg />,
    checkedIcon: <RadioStateOnSvg />,
  },

  styleOverrides: {
    root: ({ theme }: StylePropsType<RadioProps>) => ({
      color: 'transparent!important',
      '&:hover': {
        '& svg': {
          fill: theme.palette.grey[100],
        },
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
