import { SxProps } from '@mui/material';

import { Theme } from '@flyksoft/design/index';

type MenuItemStylesOptions = {
  square: boolean;
};

export const MenuItemStyles = (
  options: MenuItemStylesOptions
): SxProps<Theme> => ({
  display: 'block',
  width: '100%',
  a: {
    flexDirection: !options.square ? 'column' : 'row',
    color: (theme) => theme.palette.grey[100],
    px: !options.square ? 0 : 2,
    display: 'flex',
    alignItems: 'center',
    height: '100%',
    gap: !options.square ? 0 : 1,
    py: 1.5,
    overflow: 'hidden',
    position: 'relative',
    border: '1px solid transparent',
    borderRadius: (theme) => theme.spacing(1),
    '&:hover': {
      background: (theme) => theme.palette.common.white + '1A',
      color: (theme) => theme.palette.grey[300],
      '& path': {
        fill: (theme) => theme.palette.grey[400],
      },
    },
    '&.active-link': {
      '& .shape': {
        display: 'block',
      },
      color: (theme) => theme.palette.primary.light,
      '& path': {
        fill: (theme) => theme.palette.primary.light,
      },
      background: '#282623',
      border: '1px solid #90663D',
      borderImageSource:
        'linear-gradient(104.84deg, #90663D 4.33%, rgba(182, 139, 97, 0.07) 21.73%)',
    },
  },
  '& .shape': {
    display: 'none',
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
