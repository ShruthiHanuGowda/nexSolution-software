import {
  Components,
  inputBaseClasses,
  selectClasses,
  TextFieldProps,
} from '@mui/material';

import { InputTextProps } from '@flyksoft/design/components';
import { StylePropsType } from '@flyksoft/design/theme';

export const MuiTextField: Components['MuiTextField'] = {
  defaultProps: {
    size: 'medium',
    margin: 'normal',
  },
  styleOverrides: {
    root: ({ theme }: StylePropsType<TextFieldProps>) => ({
      ...theme.typography.body1,
      margin: 0,
      boxSizing: 'border-box',
      width: '100%',
      borderRadius: theme.spacing(0.75),
      border: `${theme.spacing(0.125)} solid ${theme.palette.grey[200]}`,
      '&:hover': {
        border: `${theme.spacing(0.125)} solid ${theme.palette.grey[600]}`,
      },
      '&:focus-within': {
        boxShadow: `0px 0px 0px 4px #F18E2E40`,
        border: `${theme.spacing(0.125)} solid ${theme.palette.primary.main}`,
      },
      fieldset: {
        display: 'none',
      },
      label: {
        margin: 0,
      },
      input: {
        padding: 0,
      },
      [`.${inputBaseClasses.root}`]: {
        paddingLeft: 0,
      },
      [`& .${inputBaseClasses.inputAdornedStart}`]: {
        paddingInlineStart: `${theme.spacing(1)} `,
      },
    }),
  },
  variants: [
    {
      props: {
        size: 'small',
      },
      style: ({ theme }: StylePropsType<InputTextProps>) => ({
        ...theme.typography.body2,
        paddingLeft: theme.spacing(1),
        input: {
          padding: `${theme.spacing(1)}`,
        },
      }),
    },
    {
      props: {
        select: true,
      },
      style: ({ theme }: StylePropsType<InputTextProps>) => ({
        ...theme.typography.body2,
        [`.${selectClasses.select}`]: {
          padding: `${theme.spacing(1)} ${theme.spacing(1.5)} `,
          height: 'max-content',
        },
        input: {
          border: 'none',
        },
        [` .${selectClasses.icon}`]: {
          padding: theme.spacing(1),
        },
        [` .${selectClasses.outlined}`]: {
          paddingRight: theme.spacing(1) + '!important',
        },
      }),
    },
  ],
};
