import { Outlet } from 'react-router-dom';

import { Box, Button } from '@flyksoft/design';

const MainLayout = () => {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'max-content repeat(4, 1fr)',
        gridTemplateRows: 'max-content repeat(4, 1fr)',
        gridColumnGap: ' 0px',
        gridRowGap: '0px',
        margin: '20px',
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
      <aside>LeftSidebar</aside>
      <header>TopHeader</header>
      <div>
        <Button size='large' variant='contained'>
          text
        </Button>
        <Button variant='contained'>text</Button>
        <Button variant='outlined'>text</Button>
      </div>
      <Box component='main'>
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
