// TODO: should fix below import
import { SxProps } from '@mui/material';

import { Theme } from '@flyksoft/design';

export const LeftSidebarStyles: SxProps<Theme> = {
  backgroundColor: (theme) => theme.palette.grey.A100,
  minHeight: '100vh',
  maxWidth: (theme) => theme.spacing(25),
  transition: 'all .3s ease',
  display: 'flex',
  flexDirection: 'column',
};
