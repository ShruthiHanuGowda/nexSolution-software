import {
  circularProgressClasses,
  CircularProgressProps,
  Components,
} from '@mui/material';

import { StylePropsType } from '@flyksoft/design/theme/types';
export const MuiCircularProgress: Components['MuiCircularProgress'] = {
  styleOverrides: {
    root: ({ theme }: StylePropsType<CircularProgressProps>) => ({
      width: `${theme.spacing(7)}!important`,
      height: `${theme.spacing(7)}!important`,
      [`& .${circularProgressClasses.circle}`]: {
        strokeLinecap: 'round',
      },
      [`& .${circularProgressClasses.circleDisableShrink}`]: {},
      trrail: {
        strokeLinecap: 'butt',
        transformOrigin: 'center center',
      },
      path: {
        stroke: '#000',
        transformOrigin: 'center center',
      },
    }),
  },
};
