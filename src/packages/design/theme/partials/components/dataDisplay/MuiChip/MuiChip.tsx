import { chipClasses, ChipProps, Components } from '@mui/material';

import { StylePropsType } from '@flyksoft/design';

export const MuiChip: Components['MuiChip'] = {
  defaultProps: {},
  styleOverrides: {
    root: ({ theme }: StylePropsType<ChipProps>) => {
      return {
        borderRadius: theme.spacing(0.75),
        height: 'initial',
        alignItems: 'center',
        [`.${chipClasses.label}`]: {
          ...theme.typography.caption,
          fontWeight: 500,
          padding: theme.spacing(0.75),
        },
        [`.${chipClasses.avatar}`]: {
          width: 15,
          height: 15,
          margin: 3,
        },
        [`.${chipClasses.icon}`]: {
          ...theme.typography.caption,
          fill: theme.palette.grey[800],
        },
      };
    },
  },
  variants: [
    {
      props: {
        color: 'default',
      },
      style: {
        background: 'transparent',
      },
    },
    {
      props: {
        color: 'success',
      },
      style: ({ theme }: StylePropsType<ChipProps>) => ({
        background: theme.palette.success.overlay,
        [`.${chipClasses.label}`]: {
          color: theme.palette.success.dark,
        },
      }),
    },
    {
      props: {
        color: 'error',
      },
      style: ({ theme }: StylePropsType<ChipProps>) => ({
        background: theme.palette.error.overlay,
        [`.${chipClasses.label}`]: {
          color: theme.palette.error.dark,
        },
      }),
    },
    {
      props: {
        color: 'info',
      },
      style: ({ theme }: StylePropsType<ChipProps>) => ({
        background: theme.palette.info.overlay,
        [`.${chipClasses.label}`]: {
          color: theme.palette.info.dark,
        },
      }),
    },
    {
      props: {
        color: 'primary',
      },
      style: ({ theme }: StylePropsType<ChipProps>) => ({
        background: theme.palette.primary.overlay,
        [`.${chipClasses.label}`]: {
          color: theme.palette.primary.darker,
        },
      }),
    },
    {
      props: {
        color: 'secondary',
      },
      style: ({ theme }: StylePropsType<ChipProps>) => ({
        background: theme.palette.secondary.overlay,
        [`.${chipClasses.label}`]: {
          color: theme.palette.secondary.dark,
        },
      }),
    },
  ],
};
