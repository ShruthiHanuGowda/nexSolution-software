import { FunctionComponent } from 'react';

import { Box, Divider, LeftSidebarHeaderProps } from '@flyksoft/design';

export const LeftSidebarHeader: FunctionComponent<LeftSidebarHeaderProps> = (
  props
) => {
  return (
    <>
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          gap: 2,
          pr: 1.5,
          justifyContent: !props.openLeftSidebar ? 'center' : 'space-between',
        }}
      >
        leftsidebar
      </Box>
      <Divider />
    </>
  );
};
