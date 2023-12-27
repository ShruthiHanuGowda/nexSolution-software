import { FunctionComponent } from 'react';

import { LeftSidebarMenuItemProps, SidebarMenuItem } from '@flyksoft/design';

export const LeftSidebarMenuItem: FunctionComponent<
  LeftSidebarMenuItemProps
> = (props) => {
  return (
    <SidebarMenuItem
      icon={props.icon}
      href={props.href}
      title={props.title}
      hideTitle={props.openLeftSidebar}
      mobileDeign={props.mobileDeign}
    />
  );
};
