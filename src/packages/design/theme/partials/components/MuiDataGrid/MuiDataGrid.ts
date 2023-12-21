import { Components } from '@mui/material';
import { DataGridProps } from '@mui/x-data-grid';
import { gridClasses } from '@mui/x-data-grid';
import type {} from '@mui/x-data-grid/themeAugmentation';

import { StylePropsType } from '@flyksoft/design/index';

export const MuiDataGrid: Components['MuiDataGrid'] = {
  defaultProps: {
    density: 'standard',
    disableRowSelectionOnClick: true,
    hideFooter: true,
  },
  styleOverrides: {
    root: ({ theme }: StylePropsType<DataGridProps>) => ({
      borderRadius: theme.spacing(0),
      overflow: 'hidden',
      [`&.${gridClasses.withBorderColor}`]: {
        borderStyle: 'hidden',
      },
      [`& .${gridClasses.withBorderColor}`]: {
        borderBottom: `1px solid ${theme.palette.grey[200]}`,
        borderColor: `${theme.palette.grey[200]}`,
      },
      [`& .${gridClasses.columnHeaders}`]: {
        color: theme.palette.grey[500],
        ...theme.typography.body2,
        '&:focus-within': {
          outline: 'none',
        },
        [`.${gridClasses.iconButtonContainer}`]: {
          visibility: 'visible',
          svg: {
            transform: 'translate(6px, 2px)',
          },
        },
      },
      [`& .${gridClasses.columnHeader}`]: {
        '&:focus-within': {
          outline: 'none',
        },
      },
      [`& .${gridClasses.columnSeparator}`]: {
        visibility: 'visible!important',
        maxWidth: '1px!important',
        width: '1px!important',
        height: '60%',
        minHeight: 'initial!important',
        background: theme.palette.grey[200],
        '&>*': {
          display: 'none',
        },
        [`&.${gridClasses['columnSeparator--sideRight']}`]: {
          right: '0px',
        },
      },

      [`& .${gridClasses.cell}`]: {
        padding: `${theme.spacing(1.5)} ${theme.spacing(1)}`,
        ...theme.typography.body2,
        [`& .${gridClasses.cellContent}`]: {
          padding: `${theme.spacing(0.75)} ${theme.spacing(1)}`,
          width: '100%',
        },
        '&:focus-within': {
          outline: 'none',
        },
      },
      [`& .${gridClasses.row}`]: {
        '&:hover': {
          background: theme.palette.grey[100],
        },
        [`&.Mui-selected`]: {
          background: theme.palette.primary.lighter,
        },
      },
    }),
  },
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  variants: [
    {
      props: {
        density: 'standard',
      },
      style: ({ theme }: StylePropsType<DataGridProps>) => ({
        [`& .${gridClasses.columnHeaders}`]: {
          background: theme.palette.grey[100],
          height: `${theme.spacing(6)}!important`,
          minHeight: `${theme.spacing(6)}!important`,
          maxHeight: `${theme.spacing(6)} !important`,
          lineHeight: `${theme.spacing(6)} !important`,
        },
      }),
    },
  ],
};
