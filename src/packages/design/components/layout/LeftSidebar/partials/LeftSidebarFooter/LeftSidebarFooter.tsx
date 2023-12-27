import { FunctionComponent } from 'react';

import {
  Box,
  LeftSidebarFooterProps,
  LeftSidebarMenuItem,
} from '@flyksoft/design';
import { TurnOffSvg } from '@flyksoft/icons';

export const LeftSidebarFooter: FunctionComponent<LeftSidebarFooterProps> = (
  props
) => {
  return (
    <Box
      sx={{
        zIndex: 200,
        a: {
          gap: 1,
          padding: props.openLeftSidebar ? '10px 45px 30px' : '20px ',
        },
      }}
    >
      <LeftSidebarMenuItem
        icon={<TurnOffSvg sx={{ height: '16px' }} fontSize='small' />}
        title='Logout'
        openLeftSidebar={props.openLeftSidebar}
      />
    </Box>
  );
};
