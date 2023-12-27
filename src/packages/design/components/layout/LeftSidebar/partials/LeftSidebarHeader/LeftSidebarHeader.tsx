import { FunctionComponent } from 'react';
import { Typography } from '@mui/material';

import { Box } from '@flyksoft/design';

export const LeftSidebarHeader: FunctionComponent<{
  openLeftSidebar: boolean;
}> = (props) => {
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          justifyContent: 'center',
          pb: props.openLeftSidebar ? '7%' : '50%',
          pt: props.openLeftSidebar ? 1.5 : 2.5,
          zIndex: 5,
        }}
      >
        <Typography
          variant={props.openLeftSidebar ? 'h3' : 'subtitle2'}
          sx={{ color: (theme) => theme.palette.common.white }}
        >
          LOGO
        </Typography>
      </Box>
    </>
  );
};
