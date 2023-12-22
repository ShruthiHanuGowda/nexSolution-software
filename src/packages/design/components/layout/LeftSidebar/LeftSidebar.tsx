import {
  Box,
  LeftSidebarFooter,
  LeftSidebarHeader,
  LeftSidebarMenuItems,
  LeftSidebarStyles,
} from '@flyksoft/design';

export const LeftSidebar = () => {
  return (
    <Box
      sx={{
        ...LeftSidebarStyles,
      }}
    >
      <LeftSidebarHeader openLeftSidebar={false} onToggleSidebar={undefined} />
      <LeftSidebarMenuItems openLeftSidebar={false} />
      <LeftSidebarFooter openLeftSidebar={false} />
    </Box>
  );
};
