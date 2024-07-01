import { FunctionComponent } from 'react';
import { useTranslation } from 'react-i18next';

import {
  Box,
  LeftSidebarFooterProps,
  LeftSidebarMenuItem,
} from '@flyksoft/design';
import { TurnOffSvg } from '@flyksoft/icons';

export const LeftSidebarFooter: FunctionComponent<LeftSidebarFooterProps> = (
  props
) => {
  const { t } = useTranslation();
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
        title={t('Log out')}
        openLeftSidebar={props.openLeftSidebar}
      />
    </Box>
  );
};
