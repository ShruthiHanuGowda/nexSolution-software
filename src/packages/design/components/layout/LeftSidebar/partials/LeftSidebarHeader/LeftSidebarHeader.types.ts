// TODO: Critical, Should fixbellow import from internal packages
import { ButtonProps } from '@mui/material';

export type LeftSidebarHeaderProps = {
  openLeftSidebar: boolean;
  onToggleSidebar: ButtonProps['onClick'];
};
