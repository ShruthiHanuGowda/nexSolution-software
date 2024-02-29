import { ArrowUp } from '@flyksoft/icons';
import { Grid } from '@flyksoft/design/components/importer';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useLocation } from 'react-router-dom';
import { ManualPackageSideBarSection } from './partials/ManualPackageSideBarSection';
import { ROUTES } from '@flyksoft/routes/router';

const sideBarArray = [
  {
    Icon: <ArrowUp />,
    name: 'Product',
    link: ROUTES.SETTING_ADD_PACKAGE_SETUP.main.href,
    buttonText: 'Add Package',
  },
];
const ManualPackageSideBar = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const location = useLocation();
  const isActive = (path) => {
    return location.pathname.includes(path);
  };

  return (
    <Grid
      container
      spacing={4}
      sx={{
        background: (theme) => theme.palette.background.paper,
        border: (theme) => `2px solid ${theme.palette.grey[300]}`,
        height: '100%',
        borderTop: 'none',
        overFlow: 'hidden',
      }}
      mt={0}
      p={1}
      direction='column'
    >
      {sideBarArray?.map((sbEl, index) => (
        <ManualPackageSideBarSection
          key={index}
          sbEl={sbEl}
        ></ManualPackageSideBarSection>
      ))}
     
    </Grid>
  );
};

export default ManualPackageSideBar;
