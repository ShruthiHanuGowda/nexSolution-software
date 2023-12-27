import { Components, TabProps } from '@mui/material';

import { StylePropsType } from '@flyksoft/design';

export const MuiTab: Components['MuiTab'] = {
  defaultProps: {},
  styleOverrides: {
    root: ({ theme }: StylePropsType<TabProps>) => {
      return {
        fontSize: '16px',
        color: theme.palette.text.primary,
        fontWeight: 600,
        [theme.breakpoints.down('sm')]: {
          fontSize: '10px',
          padding: '10px 0px !important',
          minWidth: '30px',
        },
        '&.Mui-selected': {
          color: theme.palette.text.primary,
        },
      };
    },
  },
};
