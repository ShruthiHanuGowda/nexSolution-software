import { Outlet } from 'react-router-dom';

import {
  Box,
  Hidden,
  LeftSidebar,
  TopHeader,
  TopHeaderMobile,
} from '@flyksoft/design';

const MainLayout = () => {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'max-content repeat(4, 1fr)',
        gridTemplateRows: 'max-content repeat(4, 1fr)',
        gridColumnGap: '0px',
        gridRowGap: '0px',
        overflow: 'hidden',
        height: '100vh',
        background: (theme) => theme.palette.primary.main,
        '& aside': {
          gridArea: '1 / 1 / 6 / 2',
        },
        '& header': {
          gridArea: '1 / 2 / 2 / 6',
        },
        '& main': {
          gridArea: '2 / 2 / 6 / 6',
        },
      }}
    >
      <Hidden lgDown>
        <aside>
          <LeftSidebar />
        </aside>
      </Hidden>
      <header>
        <Hidden lgDown>
          <TopHeader />
        </Hidden>
        <Hidden lgUp>
          <TopHeaderMobile />
        </Hidden>
      </header>
      <Box
        sx={{
          background: (theme) => theme.palette.background.default,
          borderRadius: { lg: '0 0 0  45px', xs: 0 },
          height: { lg: 'calc(100vh - 110px)', xs: 'initial' },
          overflow: 'auto',
        }}
        component='main'
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
