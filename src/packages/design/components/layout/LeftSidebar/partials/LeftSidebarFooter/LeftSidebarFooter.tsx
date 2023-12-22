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
        a: {
          gap: 1,
          padding: props.openLeftSidebar ? '20px 45px' : '20px ',
        },
      }}
    >
      <LeftSidebarMenuItem
        icon={<TurnOffSvg />}
        title='Logout'
        href='#'
        openLeftSidebar={props.openLeftSidebar}
      />
    </Box>
  );
};
