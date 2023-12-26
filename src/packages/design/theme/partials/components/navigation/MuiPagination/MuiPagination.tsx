import { Components, PaginationProps } from '@mui/material';

import { StylePropsType } from '@flyksoft/design/theme/types';
export const MuiPagination: Components['MuiPagination'] = {
  styleOverrides: {
    root: ({ theme }: StylePropsType<PaginationProps>) => ({
      [`& button`]: {
        color: theme.palette.primary.main,
        backgroundColor: theme.palette.background.default,
        border: `1px solid ${theme.palette.grey[300]}`,
        margin: '0',
        borderRadius: theme.spacing(1.3),
      },
      [`.MuiPaginationItem-previousNext`]: {
        border: `1px solid ${theme.palette.grey[300]}`,
        path: {
          fill: theme.palette.grey[500],
        },
      },
      [`& .Mui-selected`]: {
        color: theme.palette.primary.main,
        fontWeight: 600,
      },
    }),
  },
  variants: [
    {
      props: {
        size: 'medium',
      },
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      style: ({ theme }: StylePropsType<PaginationProps>) => ({
        '& .MuiPagination-ul': {
          gap: ' 2px',
        },
      }),
    },
  ],
};
