import { Outlet } from 'react-router-dom';
import { Alert, Snackbar } from '@mui/material';
import { atom, useAtom } from 'jotai';

import {
  Box,
  Hidden,
  LeftSidebar,
  TopHeader,
  TopHeaderMobile,
} from '@flyksoft/design';

export const alertAtom = atom<{
  open: boolean;
  message: string;
  severity: 'success' | 'error' | 'warning' | 'info';
}>({
  open: false,
  message: '',
  severity: 'success',
});
const MainLayout = () => {
  const [alert, setAlert] = useAtom(alertAtom);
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
      <Snackbar
        open={alert.open}
        autoHideDuration={6000}
        onClose={() =>
          setAlert({
            ...alert,
            open: false,
          })
        }
        // sx={{
        //   height: '70px',
        //   borderRadius: '10px',
        //   backgroundColor: 'white',
        //   boxShadow: '0px 2px 10px 0px #E0E0E066',
        //   border: '1px solid #E0E0E0',
        //   position: 'relative',
        //   '&:before': {
        //     content: '""',
        //     position: 'absolute',
        //     top: 0,
        //     bottom: 0,
        //     left: '-1px',
        //     width: '4px',
        //     backgroundColor: 'red',
        //     borderTopLeftRadius: '10px',
        //     borderBottomLeftRadius: '10px',
        //   },
        //   '&.MuiSnackbar-root': {
        //     bottom: '100px',
        //   },
        //   '& .MuiAlert-filledError': {
        //     color: 'red',
        //     backgroundColor: 'white',
        //   },
        // }}
      >
        <Alert
          onClose={() =>
            setAlert({
              ...alert,
              open: false,
            })
          }
          severity={alert.severity}
          variant='filled'
          sx={{ width: '100%' }}
        >
          {alert.message}
        </Alert>
      </Snackbar>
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
