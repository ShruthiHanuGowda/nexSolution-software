import { Outlet } from 'react-router-dom';

import { Box, LeftSidebar, TopHeader } from '@flyksoft/design';

const MainLayout = () => {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'max-content repeat(4, 1fr)',
        gridTemplateRows: 'max-content repeat(4, 1fr)',
        gridColumnGap: '0px',
        gridRowGap: '0px',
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
      <aside>
        <LeftSidebar />
      </aside>
      <header>
        <TopHeader />
      </header>
      <Box
        sx={{
          background: (theme) => theme.palette.background.default,
          borderRadius: '0 0 0  45px',
        }}
        component='main'
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
