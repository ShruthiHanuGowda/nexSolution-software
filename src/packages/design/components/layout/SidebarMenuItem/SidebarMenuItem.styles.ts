import { SxProps } from '@mui/material';

import { Theme } from '@flyksoft/design/index';

export const MenuItemStyles = (mobileDeign?: boolean): SxProps<Theme> => ({
  display: 'block',
  width: '100%',
  a: {
    flexDirection: 'row',
    color: (theme) =>
      mobileDeign ? 'black' : theme.palette.background.default,
    pr: 2,
    pl: 3,
    display: 'flex',
    alignItems: 'center',
    height: '100%',
    gap: mobileDeign ? 3 : 4,
    py: 1.5,
    position: 'relative',
    '& path': mobileDeign
      ? {
          fill: (theme) => theme.palette.grey[400],
        }
      : {},
    '&.active-link': mobileDeign
      ? {
          '& p': { fontWeight: 'bold !important' },
          color: (theme) => theme.palette.primary.main,
          '& path': {
            fill: (theme) => theme.palette.primary.main,
          },
        }
      : {
          '& span': {
            display: 'block',
            '&:before': {
              pointerEvents: 'none',
              content: `""`,
              display: 'block',
              position: 'absolute',
              height: 47,
              width: 47,
              background: (theme) => theme.palette.background.default,
              right: 0,
              top: 48,
            },
            '&:after': {
              pointerEvents: 'none',
              content: `""`,
              display: 'block',
              position: 'absolute',
              height: 75,
              width: 75,
              background: (theme) => theme.palette.primary.main,
              right: 0,
              top: 52,
              borderRadius: '0 50%',
            },
          },
          color: (theme) => theme.palette.common.black,
          '& path': {
            fill: (theme) => theme.palette.primary.main,
          },
          background: (theme) => theme.palette.background.default,
          borderTopLeftRadius: (theme) => theme.spacing(5),
          borderBottomLeftRadius: (theme) => theme.spacing(5),
          '&:before': {
            pointerEvents: 'none',
            content: `""`,
            display: 'block',
            position: 'absolute',
            height: 47,
            width: 47,
            background: (theme) => theme.palette.background.default,
            right: 0,
            top: -47,
          },
          '&:after': {
            pointerEvents: 'none',
            content: `""`,
            display: 'block',
            position: 'absolute',
            height: 75,
            width: 75,
            background: (theme) => theme.palette.primary.main,
            right: 0,
            top: -75,
            borderRadius: '0 0 50%',
          },
        },
  },
});
