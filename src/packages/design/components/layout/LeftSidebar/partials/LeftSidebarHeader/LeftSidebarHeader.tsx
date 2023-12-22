import { FunctionComponent } from 'react';

import { Box, H3 } from '@flyksoft/design';

import { LeftSidebarHeaderProps } from './LeftSidebarHeader.types';

export const LeftSidebarHeader: FunctionComponent<LeftSidebarHeaderProps> = (
  props
) => {
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          justifyContent: !props.openLeftSidebar ? 'center' : 'space-between',
          pb: 8,
          pt: 4,
        }}
      >
        <H3 sx={{ color: (theme) => theme.palette.common.white }}>LOGO</H3>
      </Box>
    </>
  );
};
