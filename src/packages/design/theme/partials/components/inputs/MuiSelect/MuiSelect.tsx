import type { Components, SelectProps } from '@mui/material';
import { inputBaseClasses, selectClasses } from '@mui/material';

import { StylePropsType } from '@flyksoft/design/index';

export const MuiSelect: Components['MuiSelect'] = {
  defaultProps: {
    MenuProps: {
      disableRestoreFocus: false,
    },
  },
  styleOverrides: {
    root: ({ theme }: StylePropsType<SelectProps>) => ({
      borderRadius: theme.spacing(1),
      width: '100%',
      padding: 0,
      border: `${theme.spacing(0.125)} solid ${theme.palette.grey[200]}`,
      '&:hover': {
        border: `${theme.spacing(0.125)} solid ${theme.palette.grey[600]}`,
      },
      [`&.${inputBaseClasses.adornedStart}`]: {
        '& svg:nth-of-type(1)': {
          margin: theme.spacing(1),
        },
        fieldset: {
          '& span': {
            left: 30,
            ...theme.typography.body2,
          },
        },
      },
      [`& .${selectClasses.outlined}`]: {
        padding: `${theme.spacing(1.25)} ${theme.spacing(1.5)}!important`,
        [`&.MuiInputBase-inputAdornedStart`]: {
          paddingLeft: 0 + '!important',
        },
        marginRight: 12,
      },
      fieldset: {
        border: 'none',
      },
      legend: {
        '& span': {
          position: 'absolute',
          top: '50%',
          height: '20px',
          opacity: 1,
          transform: 'translateY(-36%)',
          left: 7,
          ...theme.typography.body2,
        },
      },
      [`& .${selectClasses.select}`]: {
        ...theme.typography.body2,
        fontWeight: 500,
      },
    }),
  },
  variants: [
    {
      props: {
        size: 'small',
      },
      style: ({ theme }: StylePropsType<SelectProps>) => ({
        [`& .${selectClasses.outlined}`]: {
          padding: `${theme.spacing(0.88)} ${theme.spacing(1.5)}`,
        },
      }),
    },
  ],
};
