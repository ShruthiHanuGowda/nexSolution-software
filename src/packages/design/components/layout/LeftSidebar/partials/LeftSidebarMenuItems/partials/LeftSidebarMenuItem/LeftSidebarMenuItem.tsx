import { LeftSidebarMenuItemProps, SidebarMenuItem } from '@flyksoft/design';
import { FunctionComponent } from 'react';
import { useTranslation } from 'react-i18next';

export const LeftSidebarMenuItem: FunctionComponent<
  LeftSidebarMenuItemProps
> = (props) => {
  const { t } = useTranslation();

  return (
    <SidebarMenuItem
      icon={props.icon}
      href={props.href}
      title={t(props.title)}
      hideTitle={props.openLeftSidebar}
      mobileDeign={props.mobileDeign}
    />
  );
};
