// TODO: should fix below import
import { SxProps } from '@mui/material';

import { Theme } from '@flyksoft/design';

export const LeftSidebarStyles: SxProps<Theme> = {
  backgroundColor: (theme) => theme.palette.primary.main,
  minHeight: '100vh',
  width: (theme) => theme.spacing(30),
  transition: 'all .3s ease',
  display: 'flex',
  flexDirection: 'column',
  paddingLeft: (theme) => theme.spacing(4),
  position: 'relative',
};
