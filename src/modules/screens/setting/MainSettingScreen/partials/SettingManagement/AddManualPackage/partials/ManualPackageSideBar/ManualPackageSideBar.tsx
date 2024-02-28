import { ArrowUp } from '@flyksoft/icons';
import { Grid } from '@flyksoft/design/components/importer';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useLocation, useNavigate } from 'react-router-dom';
import { ManualPackageSideBarSection } from './partials/ManualPackageSideBarSection';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { ROUTES } from '@flyksoft/routes/router';
import { AwardSvg } from '@flyksoft/icons/svg/common/AwardSvg';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';

const sideBarArray = [
  {
    Icon: <ArrowUp />,
    name: 'Product',
    link: 'add-package',
    buttonText: 'Add Package',
  },
];
const ManualPackageSideBar = () => {
  const matches = useMediaQuery('(min-width:900px)');
  const location = useLocation();
  const isActive = (path) => {
    return location.pathname.includes(path);
  };
  const navigate = useNavigate();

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
