import { useState } from 'react';

import {
  Box,
  LeftSidebarFooter,
  LeftSidebarHeader,
  LeftSidebarMenuItems,
  LeftSidebarStyles,
} from '@flyksoft/design';

export const LeftSidebar = () => {
  const [openLeftSidebar, setOpenLeftSidebar] = useState<boolean>(true);

  return (
    <Box
      sx={{
        ...LeftSidebarStyles,
        width: (theme) => theme.spacing(openLeftSidebar ? 25 : 14),
      }}
    >
      <LeftSidebarHeader
        openLeftSidebar={openLeftSidebar}
        onToggleSidebar={() => setOpenLeftSidebar((prev) => !prev)}
      />
      <LeftSidebarMenuItems openLeftSidebar={openLeftSidebar} />
      <LeftSidebarFooter openLeftSidebar={openLeftSidebar} />
    </Box>
  );
};
