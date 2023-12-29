import { loadingButtonClasses } from '@mui/lab';
import {
  buttonClasses,
  type ButtonProps,
  type Components,
  type ComponentsVariants,
} from '@mui/material';

import { StylePropsType } from '@flyksoft/design';
const colors = ['primary', 'secondary'] as const;

const variations: ComponentsVariants['MuiButton'] = colors.flatMap((color) => {
  return [
    {
      props: {
        variant: 'contained',
        color: color,
      },
      style: ({ theme }: StylePropsType<ButtonProps>) => ({
        color: theme.palette.text.primary,
        [`.${loadingButtonClasses.loadingIndicator}`]: {
          color: theme.palette[color].main,
        },
        '&:hover': {
          backgroundColor: theme.palette[color].main,
        },
        '&:active': {
          backgroundColor: theme.palette.primary.dark,
          color: theme.palette.text.primary,
        },
      }),
    },
    {
      props: {
        variant: 'text',
        color: color,
      },
      style: ({ theme }: StylePropsType<ButtonProps>) => ({
        color: theme.palette[color].main,
        [`.${loadingButtonClasses.loadingIndicator}`]: {
          color: theme.palette[color].main,
        },
        '&:hover': {
          backgroundColor: 'inherit',
        },
      }),
    },
    {
      props: {
        variant: 'outlined',
        color: color,
      },
      style: ({ theme }: StylePropsType<ButtonProps>) => ({
        color: theme.palette.text.primary,
        borderColor: theme.palette.grey[200],
        '&:hover': {
          backgroundColor: theme.palette.grey[100],
          borderColor: theme.palette.grey[400],
        },
        [`.${loadingButtonClasses.loadingIndicator}`]: {
          color: theme.palette[color].main,
        },
      }),
    },
  ] as const;
});

export const MuiButton: Components['MuiButton'] = {
  defaultProps: {
    disableElevation: true,
    size: 'medium',
    variant: 'outlined',
    color: 'primary',
  },
  styleOverrides: {
    root: ({ theme }: StylePropsType<ButtonProps>) => ({
      textTransform: 'none',
      ...theme.typography.body1,
      padding: `${theme.spacing(1)} ${theme.spacing(3)}`,
      fontWeight: '600',
      minWidth: 'max-content',
      [`&.${loadingButtonClasses.root}`]: {
        textTransform: 'initial',
      },
      [`&.${loadingButtonClasses.loading}`]: {
        backgroundColor: theme.palette.primary.main,
      },
      [`&.${buttonClasses.focusVisible}`]: {
        color: theme.palette.text.primary,
      },
    }),
  },
  variants: [
    {
      props: {
        variant: 'contained',
      },
      style: ({ theme }: StylePropsType<ButtonProps>) => ({
        color: `${theme.palette.common.white} !important`,
        fontWeight: 500,
      }),
    },
    {
      props: {
        variant: 'contained',
        size: 'small',
      },
      style: {
        borderRadius: '10px',
        fontSize: '15px !important',
        paddingInline: '40px !important',
      },
    },
    {
      props: {
        variant: 'contained',
        color: 'error',
      },
      style: ({ theme }: StylePropsType<ButtonProps>) => ({
        color: `${theme.palette.error.main} !important`,
        backgroundColor: theme.palette.error.light,

        '&:hover': {
          color: theme.palette.error.main,
          backgroundColor: theme.palette.error.light,
        },
      }),
    },
    {
      props: {
        variant: 'contained',
        color: 'success',
      },
      style: ({ theme }: StylePropsType<ButtonProps>) => ({
        color: `${theme.palette.success.main} !important`,
        backgroundColor: theme.palette.success.light,

        '&:hover': {
          color: theme.palette.success.main,
          backgroundColor: theme.palette.success.light,
        },
      }),
    },
    {
      props: {
        variant: 'outlined',
      },
      style: ({ theme }: StylePropsType<ButtonProps>) => ({
        color: `${theme.palette.primary.main} !important`,
        border: `1px solid ${theme.palette.primary.main} !important`,
        borderRadius: '10px !important',
      }),
    },
    {
      props: {
        size: 'large',
      },
      style: ({ theme }: StylePropsType<ButtonProps>) => ({
        ...theme.typography.subtitle2,
        padding: `${theme.spacing(2.2)} ${theme.spacing(2)}`,
      }),
    },
    ...variations,
  ],
};
