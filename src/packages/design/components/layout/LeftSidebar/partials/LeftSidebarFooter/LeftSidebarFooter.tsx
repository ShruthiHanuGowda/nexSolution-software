import { FunctionComponent } from 'react';

import {
  Divider,
  LeftSidebarFooterProps,
  LeftSidebarMenuItem,
} from '@flyksoft/design';
import { HeadphoneLineSvg } from '@flyksoft/icons';

export const LeftSidebarFooter: FunctionComponent<LeftSidebarFooterProps> = (
  props
) => {
  return (
    <>
      <LeftSidebarMenuItem
        icon={<HeadphoneLineSvg />}
        title='Support'
        href='#'
        openLeftSidebar={props.openLeftSidebar}
      />
      <Divider />
    </>
  );
};
