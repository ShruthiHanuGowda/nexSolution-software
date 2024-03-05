import { Grid } from '@flyksoft/design/components/importer';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';

export const SideBar = ({ children, lean = false }) => {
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
        border: (theme) => `2px solid ${theme.palette.grey[300]}`,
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
