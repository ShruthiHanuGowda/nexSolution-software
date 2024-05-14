import { useLocation, useNavigate } from 'react-router-dom';

import { Grid } from '@flyksoft/design/components/importer';

export const SideBar = ({ children, lean = false, noBorder = false }) => {
  const location = useLocation();
  const isActive = (path) => {
    return location.pathname.includes(path);
  };
  const navigate = useNavigate();
  return (
    <Grid
      container
      sx={{
        background: (theme) => theme.palette.background.paper,
        border: noBorder
          ? '0'
          : (theme) => `2px solid ${theme.palette.grey[300]}`,
        height: '100%',
        borderTop: 'none',
        overFlow: 'hidden',
      }}
      mt={0}
      p={lean ? 0 : 1}
      direction='column'
    >
      {children}
    </Grid>
  );
};
