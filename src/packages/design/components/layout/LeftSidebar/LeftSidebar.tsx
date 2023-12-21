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
      <LeftSidebarHeader />
      <LeftSidebarMenuItems />
      <LeftSidebarFooter />
    </Box>
  );
};
