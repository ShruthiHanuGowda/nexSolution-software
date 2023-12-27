import { Components, TabsProps } from '@mui/material';

import { StylePropsType } from '@flyksoft/design';

export const MuiTabs: Components['MuiTabs'] = {
  defaultProps: {},
  styleOverrides: {
    root: ({ theme }: StylePropsType<TabsProps>) => {
      return {
        '& .MuiTabs-flexContainer ': {
          borderBottom: `2px solid ${theme.palette.grey[300]}`,
          justifyContent: 'space-between !important',
          [theme.breakpoints.down('sm')]: {
            gap: '8px',
          },
        },
        '& .MuiTabs-indicator': {
          backgroundColor: theme.palette.primary.main,
          height: '5px',
          borderRadius: '1px',
        },
      };
    },
  },
};
