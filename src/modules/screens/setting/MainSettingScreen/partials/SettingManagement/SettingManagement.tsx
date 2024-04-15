import { ReactNode } from 'react';
import { Box } from '@flyksoft/design/components/importer';

export const SettingManagement = (props: { outlet: ReactNode }) => {
  return <Box>{props.outlet}</Box>;
};
