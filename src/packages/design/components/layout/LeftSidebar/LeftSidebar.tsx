import { useState } from 'react';

import {
  Box,
  ButtonBase,
  LeftSidebarFooter,
  LeftSidebarHeader,
  LeftSidebarMenuItems,
  LeftSidebarStyles,
} from '@flyksoft/design';
import { SidebarToggleSvg } from '@flyksoft/icons/svg';

export const LeftSidebar = () => {
  const [openLeftSidebar, setOpenLeftSidebar] = useState<boolean>(true);
  return (
    <Box
      sx={{
        ...LeftSidebarStyles,
        width: (theme) =>
          openLeftSidebar ? theme.spacing(30) : theme.spacing(13),
      }}
    >
      <ButtonBase
        onClick={() => setOpenLeftSidebar((prev) => !prev)}
        sx={{
          position: 'absolute',
          top: 22,
          right: -64,
          maxWidth: 'max-content',
        }}
      >
        <SidebarToggleSvg />
      </ButtonBase>
      <LeftSidebarHeader openLeftSidebar={openLeftSidebar} />
      <Box flex={1}>
        <LeftSidebarMenuItems openLeftSidebar={openLeftSidebar} />
      </Box>
      <LeftSidebarFooter openLeftSidebar={openLeftSidebar} />
    </Box>
  );
};
