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
    variant: 'outlined',
  },
  styleOverrides: {
    root: ({ theme }: StylePropsType<TextFieldProps>) => ({
      margin: 0,
      ...theme.typography.body1,
      width: '100%',
      fieldset: {
        display: 'none',
      },
      label: {
        ...theme.typography.body1,
        fontWeight: 500,
        marginBottom: theme.spacing(2),
        color: theme.palette.text.primary,
      },
      [`.${inputBaseClasses.root}`]: {
        boxSizing: 'border-box',
        borderRadius: theme.spacing(0.75),
        border: `2px solid ${theme.palette.grey[400]}`,
        '&:hover': {
          border: `2px solid ${theme.palette.grey[400]}`,
        },
        '&:focus-within': {
          border: `2px solid ${theme.palette.primary.main}`,
        },
        input: {
          padding: `${theme.spacing(2.5)} ${theme.spacing(3)}`,
        },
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
        input: {
          padding: `${theme.spacing(1)} ${theme.spacing(1.5)}!important `,
        },
        label: {
          marginBottom: '8px',
          color: theme.palette.text.primary,
          fontSize: '14px',
        },
        '& ::placeHolder': {
          fontSize: '16px',
          fontWeight: 600,
          color: theme.palette.text.secondery,
          [theme.breakpoints.down('md')]: {
            fontSize: '12px',
          },
        },
      }),
    },
    {
      props: {
        multiline: true,
      },
      style: ({ theme }: StylePropsType<InputTextProps>) => ({
        '& .MuiInputBase-root': {
          padding: '16px',
          [theme.breakpoints.down('md')]: {
            padding: '8px',
          },
        },
        '& textarea::placeHolder': {
          fontSize: '16px',
          fontWeight: 600,
          color: theme.palette.grey[400],
          [theme.breakpoints.down('md')]: {
            fontSize: '12px',
          },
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
