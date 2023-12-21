import { Box, LeftSidebarMenuItem } from '@flyksoft/design';
import { TurnOffSvg } from '@flyksoft/icons';

export const LeftSidebarFooter = () => {
  return (
    <Box
      sx={{
        a: {
          gap: 1,
          padding: '20px 45px',
        },
      }}
    >
      <LeftSidebarMenuItem icon={<TurnOffSvg />} title='Logout' href='#' />
    </Box>
  );
};
