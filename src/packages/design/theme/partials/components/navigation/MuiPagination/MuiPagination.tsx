import { Components, PaginationProps } from '@mui/material';

import { StylePropsType } from '@flyksoft/design/theme/types';
export const MuiPagination: Components['MuiPagination'] = {
  styleOverrides: {
    root: ({ theme }: StylePropsType<PaginationProps>) => ({
      [`& button`]: {
        color: theme.palette.grey[800],
      },
      [`.MuiPaginationItem-previousNext`]: {
        border: `1px solid ${theme.palette.grey[300]}`,
        path: {
          fill: theme.palette.grey[500],
        },
      },
      [`& .Mui-selected`]: {
        backgroundColor: `${theme.palette.primary[100]}!important`,
        color: theme.palette.primary.main,
        fontWeight: 600,
      },
    }),
  },
};
